{{--
    Filled (brass) email button, matching the site's primary buttons:
    solid --theme-brass fill with a darker brass border. The bgcolor
    attribute keeps the fill in Outlook, which ignores CSS backgrounds.
--}}
<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:8px auto 0 auto;">
    <tr>
        <td align="center" bgcolor="#a8872a" style="border:1px solid #8e7222;border-radius:3px;">
            <a href="{{ $url }}" target="_blank" style="display:inline-block;padding:12px 26px;font-family:'Instrument Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:0.02em;color:#ffffff;text-decoration:none;">
                {{ $label }}
            </a>
        </td>
    </tr>
</table>
