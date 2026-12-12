@extends('mail.layout')

@section('title', 'Message received')
@section('eyebrow', 'Thank you')
@section('preheader', 'We have received your message and will get back to you as soon as possible.')

@section('content')
    <p style="margin:0 0 16px 0;">Hi {{ $contact->name }},</p>

    <p style="margin:0 0 16px 0;">
        Thank you for reaching out! I've received your message and will get
        back to you as soon as possible.
    </p>

    <p style="margin:0 0 12px 0;">Here's a copy of your message for your records:</p>

    <div style="background-color:#faf9f6;border:1px solid #e3ded0;border-left:3px solid #a8872a;border-radius:3px;padding:18px 20px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">Subject</div>
        <div style="margin:4px 0 14px 0;font-size:15px;font-weight:600;color:#3a362e;">{{ $contact->subject }}</div>
        <div style="font-size:15px;line-height:1.65;color:#4c473c;white-space:pre-wrap;word-break:break-word;">{{ $contact->message }}</div>
    </div>

    <p style="margin:18px 0 0 0;">I typically respond within 24-48 hours.</p>

    <p style="margin:16px 0 8px 0;">Best regards,<br><span style="font-weight:700;color:#3a362e;">{{ config('app.name') }}</span></p>

    @include('mail.partials.button', [
        'url' => url('/'),
        'label' => 'Visit the Portfolio',
    ])
@endsection

@section('footer-note', 'This is an automated response. Please do not reply to this email — use the contact form if you need anything else.')
