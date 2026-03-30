<?php

namespace App\Services\Mail;

use App\Contracts\MailerInterface;
use Illuminate\Support\Facades\Mail;

class MailerService implements MailerInterface
{
    public function sendRaw(string $email, string $subject, string $body): void
    {
        Mail::raw($body, function ($message) use ($email, $subject) {
            $message->to($email, '')->subject($subject);
        });
    }
}
