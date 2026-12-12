<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>@yield('title', config('app.name'))</title>
    <style>
        /* Resets only — all design styling is inline so it survives
           mail clients that strip or ignore <style> blocks. */
        html, body { margin: 0 !important; padding: 0 !important; }
        img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        table { border-collapse: collapse !important; }
        @media only screen and (max-width: 620px) {
            .email-container { width: 100% !important; }
            .email-pad { padding-left: 22px !important; padding-right: 22px !important; }
        }
    </style>
</head>
<body style="margin:0;padding:0;background-color:#edeae4;font-family:'Instrument Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    {{-- Preheader: shown as the inbox preview snippet, hidden in the body --}}
    <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
        @yield('preheader')
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#edeae4;">
        <tr>
            <td align="center" style="padding:32px 16px;">
                <!--[if mso]>
                <table role="presentation" width="600" cellpadding="0" cellspacing="0">
                    <tr><td>
                <![endif]-->
                <table class="email-container" role="presentation" width="600" cellpadding="0" cellspacing="0" align="center" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #d9d3c3;border-top:3px solid #a8872a;border-radius:3px;">
                    {{-- Header --}}
                    <tr>
                        <td class="email-pad" style="padding:30px 40px 0 40px;">
                            <div style="font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#7d6010;">
                                @yield('eyebrow', config('app.name'))
                            </div>
                            <h1 style="margin:10px 0 0 0;font-size:24px;line-height:1.3;font-weight:800;letter-spacing:-0.015em;color:#3a362e;">
                                @yield('title')
                            </h1>
                            <div style="width:44px;height:2px;background-color:#a8872a;font-size:0;line-height:0;margin-top:14px;">&nbsp;</div>
                        </td>
                    </tr>

                    {{-- Body --}}
                    <tr>
                        <td class="email-pad" style="padding:24px 40px 32px 40px;font-size:15px;line-height:1.65;color:#4c473c;">
                            @yield('content')
                        </td>
                    </tr>

                    {{-- Footer --}}
                    <tr>
                        <td class="email-pad" align="center" style="padding:18px 40px;background-color:#faf9f6;border-top:1px solid #e6e1d3;font-size:12px;line-height:1.6;color:#8a8478;">
                            <span style="font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#635d52;">{{ config('app.name') }}</span>
                            &nbsp;·&nbsp;
                            <a href="{{ url('/') }}" target="_blank" style="color:#7d6010;text-decoration:underline;text-underline-offset:3px;">{{ parse_url(config('app.url'), PHP_URL_HOST) }}</a>
                            <br>
                            @yield('footer-note', 'Automated email from the portfolio website.')
                        </td>
                    </tr>
                </table>
                <!--[if mso]>
                    </td></tr>
                </table>
                <![endif]-->
            </td>
        </tr>
    </table>
</body>
</html>
