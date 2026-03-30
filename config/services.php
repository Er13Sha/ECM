<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'mailgun' => [
        'domain' => env('MAILGUN_DOMAIN'),
        'secret' => env('MAILGUN_SECRET'),
        'endpoint' => env('MAILGUN_ENDPOINT', 'api.mailgun.net'),
        'scheme' => 'https',
    ],

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'ecm' => [
        'frontend_url' => env('FRONTEND_URL', env('APP_URL', 'http://127.0.0.1:8000')),
        'socket_url' => env('SOCKET_URL', 'http://127.0.0.1:3000'),
        'mail_web_url' => env('MAIL_WEB_URL', 'https://mail.example.com'),
        'mail_imap_host' => env('MAIL_IMAP_HOST', '127.0.0.1'),
        'employee_email_domain' => env('EMPLOYEE_EMAIL_DOMAIN', 'example.com'),
    ],

];
