@extends('mail.layout')

@section('title', $contactMessage->subject)
@section('eyebrow', 'New contact message')
@section('preheader', "New message from {$contactMessage->name} via the portfolio contact form.")

@section('content')
    <p style="margin:0 0 20px 0;">
        You have received a new message from your portfolio's contact form.
        Reply directly to this email to answer {{ $contactMessage->name }}.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
            <td style="padding:10px 16px 10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;width:110px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">From</td>
            <td style="padding:10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;font-size:15px;color:#3a362e;">{{ $contactMessage->name }}</td>
        </tr>
        <tr>
            <td style="padding:10px 16px 10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">Email</td>
            <td style="padding:10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;font-size:15px;">
                <a href="mailto:{{ $contactMessage->email }}" style="color:#7d6010;text-decoration:underline;text-underline-offset:3px;">{{ $contactMessage->email }}</a>
            </td>
        </tr>
        <tr>
            <td style="padding:10px 16px 10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">Subject</td>
            <td style="padding:10px 0;vertical-align:top;border-bottom:1px solid #ece7d9;font-size:15px;color:#3a362e;">{{ $contactMessage->subject }}</td>
        </tr>
        @if ($contactMessage->created_at)
            <tr>
                <td style="padding:10px 16px 10px 0;vertical-align:top;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">Received</td>
                <td style="padding:10px 0;vertical-align:top;font-size:15px;color:#3a362e;">{{ $contactMessage->created_at->format('M j, Y · g:i A') }}</td>
            </tr>
        @endif
    </table>

    <div style="margin:24px 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#635d52;">Message</div>
    <div style="background-color:#faf9f6;border:1px solid #e3ded0;border-left:3px solid #a8872a;border-radius:3px;padding:18px 20px;font-size:15px;line-height:1.65;color:#4c473c;white-space:pre-wrap;word-break:break-word;">{{ $contactMessage->message }}</div>

    @include('mail.partials.button', [
        'url' => route('admin.messages.show', $contactMessage->id),
        'label' => 'View in Admin Panel',
    ])
@endsection

@section('footer-note', 'Automated notification from your portfolio website.')
