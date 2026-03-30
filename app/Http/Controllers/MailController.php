<?php

namespace App\Http\Controllers;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\MailerInterface;
use App\Services\Mail\MailInboxService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;

class MailController extends Controller
{
    public function __construct(
        private MailerInterface $mailer,
        private MailInboxService $mailInboxService,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function application_create($email)
    {
        $applicationUrl = rtrim(Config::get('services.ecm.frontend_url'), '/') . '/application';
        $this->mailer->sendRaw($email, 'Новая заявка!', "У вас новая заявка! {$applicationUrl}");
    }

    public function event_create($email, $title, $body)
    {
        $this->mailer->sendRaw($email, $title, $body);
    }

    public function test()
    {
        $email = Config::get('mail.from.address');
        $applicationUrl = rtrim(Config::get('services.ecm.frontend_url'), '/') . '/application';
        $this->mailer->sendRaw($email, 'test!', "Test! {$applicationUrl}");
    }

    public function getMessagesFromMail(Request $request)
    {
        $page = (int) ($request->page ?: 1);
        $user = $this->currentUserContext->user();

        return response()->json($user ? $this->mailInboxService->getMessages($user, $page) : ['items' => []]);
    }
}
