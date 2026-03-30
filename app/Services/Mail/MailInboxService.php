<?php

namespace App\Services\Mail;

use App\Http\Resources\EmployeeSimpleResource;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Support\Facades\Config;

class MailInboxService
{
    public function getMessages(User $user, int $page = 1, int $perPage = 10): array
    {
        $mailImapHost = Config::get('services.ecm.mail_imap_host');
        $mailWebUrl = rtrim(Config::get('services.ecm.mail_web_url'), '/');

        $inbox = imap_open("{{$mailImapHost}:143/novalidate-cert}INBOX", $user->email, $user->email_password);

        $data = collect();
        foreach (imap_sort($inbox, SORTARRIVAL, 1, null, 'ALL') as $msgNumber) {
            $struct = imap_fetchstructure($inbox, $msgNumber);
            $attachments = $this->extractAttachments($struct, $user, $msgNumber, $mailWebUrl);
            $overview = imap_fetch_overview($inbox, $msgNumber, 0);
            $body = $msgNumber ? $this->getBody($msgNumber, $inbox) : '';

            if ($overview) {
                $overview[0]->subject = mb_decode_mimeheader($overview[0]->subject);
                $overview[0]->from = mb_decode_mimeheader($overview[0]->from);
            }

            $headers = imap_fetchheader($inbox, $msgNumber);
            preg_match_all('/([^: ]+): (.+?(?:\r\n\s(?:.+?))*)\r\n/m', $headers, $matches);

            $data->push([
                'struct' => $struct,
                'overview' => count($overview) > 0 ? $overview[0] : $overview,
                'body' => $body,
                'attachments' => $attachments,
                'employee' => $this->resolveEmployee($matches),
            ]);
        }

        imap_close($inbox);

        return [
            'items' => $data->forPage($page, $perPage)->values(),
        ];
    }

    private function extractAttachments($structure, User $user, int $msgNumber, string $mailWebUrl): array
    {
        $attachments = [];
        if (!isset($structure->parts) || !count($structure->parts)) {
            return $attachments;
        }

        foreach ($structure->parts as $part) {
            if (!isset($part->dparameters)) {
                continue;
            }

            foreach ($part->dparameters as $param) {
                $str = $param->value;
                $str = imap_qprint($str);
                $str = preg_replace("/\=([A-F][A-F0-9])/", "%$1", $str);
                $str = urldecode($str);
                $str = mb_convert_encoding($str, 'UTF-8', 'KOI8-R, UTF-8');
                $string = explode('?', $str);

                if (count($string) < 4) {
                    continue;
                }

                $urlencode = urlencode($string[3]);
                $attachments[] = [
                    'file' => [
                        'name' => $string[3],
                        'link' => $mailWebUrl . '/SOGo/so/' . $user->email . '/Mail/0/folderINBOX/' . ($msgNumber + 1) . '/2/asAttachment/' . $urlencode,
                    ],
                ];
            }
        }

        return $attachments;
    }

    private function resolveEmployee(array $matches)
    {
        if (count($matches) < 2 || !isset($matches[2][0])) {
            return '';
        }

        $fromEmail = trim(preg_replace("([<->]+)", '', $matches[2][0]));
        return EmployeeSimpleResource::collection(Employee::where('email', $fromEmail)->get());
    }

    private function getBody($uid, $imap)
    {
        $body = $this->getPart($imap, $uid, 'TEXT/HTML');
        if ($body === '') {
            $body = $this->getPart($imap, $uid, 'TEXT/PLAIN');
        }

        return $body;
    }

    private function getPart($imap, $uid, string $mimetype, $structure = false, $partNumber = false)
    {
        if (!$structure) {
            $structure = imap_fetchstructure($imap, $uid);
        }

        if (!$structure) {
            return false;
        }

        if ($mimetype === $this->getMimeType($structure)) {
            if (!$partNumber) {
                $partNumber = 1;
            }

            $text = imap_fetchbody($imap, $uid, $partNumber);
            switch ($structure->encoding) {
                case 3:
                    return imap_base64($text);
                case 4:
                    $str = imap_qprint($text);
                    $str = preg_replace("/\=([A-F][A-F0-9])/", "%$1", $str);
                    $str = urldecode($str);
                    $str = mb_convert_encoding($str, 'UTF-8', 'KOI8-R, UTF-8');
                    return $str;
                default:
                    return $text;
            }
        }

        if ($structure->type == 1) {
            foreach ($structure->parts as $index => $subStruct) {
                $prefix = $partNumber ? $partNumber . '.' : '';
                $data = $this->getPart($imap, $uid, $mimetype, $subStruct, $prefix . ($index + 1));
                if ($data) {
                    return $data;
                }
            }
        }

        return false;
    }

    private function getMimeType($structure): string
    {
        $primaryMimetype = ['TEXT', 'MULTIPART', 'MESSAGE', 'APPLICATION', 'AUDIO', 'IMAGE', 'VIDEO', 'OTHER'];

        if ($structure->subtype) {
            return $primaryMimetype[(int) $structure->type] . '/' . $structure->subtype;
        }

        return 'TEXT/PLAIN';
    }
}
