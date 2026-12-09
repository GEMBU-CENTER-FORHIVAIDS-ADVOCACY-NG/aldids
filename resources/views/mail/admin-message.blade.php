<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
        .header { background: #1e293b; color: white; padding: 20px; text-align: center; }
        .content { padding: 30px 20px; }
        .message-body { background: #f8fafc; padding: 15px; border-left: 4px solid #3b82f6; margin: 15px 0; white-space: pre-wrap; }
        .footer { background: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; }
    </style>
</head>
<body>
    <div class="header">
        <h1>{{ $subjectLine }}</h1>
    </div>
    <div class="content">
        <p>Hi {{ $recipientName ?: 'there' }},</p>

        <div class="message-body">{{ $bodyText }}</div>

        <p>Best regards,<br>{{ config('app.name') }}</p>
    </div>
    <div class="footer">
        <p>Sent from {{ config('app.name') }}.</p>
    </div>
</body>
</html>
