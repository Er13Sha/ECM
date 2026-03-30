<?php

namespace App\Contracts;

interface MailerInterface
{
    public function sendRaw(string $email, string $subject, string $body): void;
}
