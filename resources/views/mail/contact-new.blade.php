<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; }
        .header { background: #1e293b; color: white; padding: 20px; text-align: center; }
        .content { padding: 30px 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #1e293b; }
        .message-body { background: #f8fafc; padding: 15px; border-left: 4px solid #3b82f6; margin: 15px 0; white-space: pre-wrap; }
        .footer { background: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; }
        .btn { display: inline-block; padding: 10px 20px; background: #3b82f6; color: white; text-decoration: none; border-radius: 5px; margin-top: 15px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>New Contact Message</h1>
    </div>
    <div class="content">
        <p>You have received a new message from your portfolio's contact form.</p>
        
        <div class="field">
            <span class="label">From:</span> {{ $message->name }}
        </div>
        <div class="field">
            <span class="label">Email:</span> {{ $message->email }}
        </div>
        <div class="field">
            <span class="label">Subject:</span> {{ $message->subject }}
        </div>
        <div class="field">
            <span class="label">Message:</span>
            <div class="message-body">{{ $message->message }}</div>
        </div>
        
        <p style="text-align: center;">
            <a href="{{ route('admin.messages.show', $message->id) }}" class="btn">View in Admin Panel</a>
        </p>
    </div>
    <div class="footer">
        <p>This is an automated notification from your portfolio website.</p>
    </div>
</body>
</html>
