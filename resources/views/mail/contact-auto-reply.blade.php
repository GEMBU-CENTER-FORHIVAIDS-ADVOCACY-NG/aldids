<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
        .header { background: #1e293b; color: white; padding: 20px; text-align: center; }
        .content { padding: 30px 20px; }
        .footer { background: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Thank You for Contacting Us</h1>
    </div>
    <div class="content">
        <p>Hi {{ $contact->name }},</p>
        
        <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
        
        <p>Here's a copy of your message for your records:</p>
        
        <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #3b82f6; margin: 15px 0;">
            <p><strong>Subject:</strong> {{ $contact->subject }}</p>
            <p style="white-space: pre-wrap;">{{ $contact->message }}</p>
        </div>
        
        <p>I typically respond within 24-48 hours.</p>
        
        <p>Best regards,<br>{{ config('app.name') }}</p>
    </div>
    <div class="footer">
        <p>This is an automated response. Please do not reply to this email.</p>
    </div>
</body>
</html>
