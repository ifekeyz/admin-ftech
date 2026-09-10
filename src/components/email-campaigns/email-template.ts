export interface CampaignContent {
  headline: string
  body: string
  buttonLabel?: string
  buttonUrl?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Build an email-client-safe HTML document from the structured composer fields.
 * Table layout + inline styles only — no external CSS, no scripts.
 */
export function buildCampaignHtml(content: CampaignContent): string {
  const headline = escapeHtml(content.headline.trim())

  const paragraphs = content.body
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(
      (block) =>
        `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#333333;">${escapeHtml(
          block,
        ).replace(/\n/g, '<br />')}</p>`,
    )
    .join('')

  const hasButton =
    Boolean(content.buttonLabel?.trim()) && Boolean(content.buttonUrl?.trim())
  const button = hasButton
    ? `<p style="margin:24px 0 0;"><a href="${escapeHtml(
        content.buttonUrl!.trim(),
      )}" style="display:inline-block;background:#A1CF70;color:#0B2545;font-weight:bold;text-decoration:none;padding:12px 28px;border-radius:999px;font-size:14px;">${escapeHtml(
        content.buttonLabel!.trim(),
      )}</a></p>`
    : ''

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">
        <tr><td style="background:#0B2545;padding:20px 32px;">
          <span style="color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:0.02em;">Dasamonie</span>
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#0B2545;">${headline}</h1>
          ${paragraphs}
          ${button}
        </td></tr>
        <tr><td style="padding:20px 32px;background:#f4f5f7;color:#8792a2;font-size:12px;line-height:1.5;">
          You received this email because you have a Dasamonie account.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
