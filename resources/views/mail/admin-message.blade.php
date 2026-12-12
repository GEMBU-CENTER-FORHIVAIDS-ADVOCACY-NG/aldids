@extends('mail.layout')

@section('title', $subjectLine)
@section('eyebrow', 'A message from '.config('app.name'))
@section('preheader', $subjectLine)

@section('content')
    <p style="margin:0 0 16px 0;">Hi {{ $recipientName ?: 'there' }},</p>

    <div style="background-color:#faf9f6;border:1px solid #e3ded0;border-left:3px solid #a8872a;border-radius:3px;padding:18px 20px;font-size:15px;line-height:1.65;color:#4c473c;white-space:pre-wrap;word-break:break-word;">{{ $bodyText }}</div>

    <p style="margin:18px 0 0 0;">Best regards,<br><span style="font-weight:700;color:#3a362e;">{{ config('app.name') }}</span></p>

    @include('mail.partials.button', [
        'url' => url('/contact'),
        'label' => 'Visit the Portfolio',
    ])
@endsection

@section('footer-note', 'Sent from '.config('app.name').'.')
