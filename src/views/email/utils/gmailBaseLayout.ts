export interface GmailLayoutOptions {
  bodyContent: string;
  /** Optional <title> for the HTML document */
  title?: string;
}

/**
 * Gmail-friendly layout
 * - Accepts either raw HTML string or { bodyContent, title }
 * - Ensures body content is placed inside a <tr><td> cell
 */
export function gmailLayout(input: string | GmailLayoutOptions): string {
  const bodyContent =
    typeof input === 'string' ? input : input.bodyContent;
  const pageTitle =
    typeof input === 'string' ? 'BitGoGet' : (input.title || 'BitGoGet');

  return `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="x-apple-disable-message-reformatting" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${pageTitle}</title>
  </head>

  <body style="margin:0; padding:0; background-color:#f9fafb;">
    <center style="width:100%; background-color:#f9fafb; padding:40px 0;">
      <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f9fafb;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" role="presentation"
              style="background-color:#ffffff; border-radius:8px; overflow:hidden; border:1px solid #e5e7eb; font-family:Arial, sans-serif;">
              
              <!-- Header -->
              <tr>
                <td style="background-color:#111827; padding:24px; text-align:center;">
                  <img src="https://space.bitgoget.xyz/assets/bgg-logo-small.png"
                       alt="BitGoGet Logo" width="160"
                       style="display:block; margin:0 auto; border:0; outline:none; text-decoration:none;" />
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:30px; color:#111827; font-size:15px; line-height:1.6;">
                  ${bodyContent}
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding:20px 16px 24px; background-color:#f9fafb; text-align:center; font-size:14px; color:#9ca3af;">
                  <div style="margin-bottom:12px;">
                    <a href="https://t.me/BGGChain" style="margin:0 6px; display:inline-block;" title="Telegram">
                      <img src="https://img.icons8.com/ios-filled/50/40B3E0/telegram-app.png" alt="Telegram" width="30" style="vertical-align:middle; border:0; outline:none; text-decoration:none;" />
                    </a>
                    <a href="https://discord.gg/3rbeT4gC" style="margin:0 6px; display:inline-block;" title="Discord">
                      <img src="https://img.icons8.com/ios-filled/50/5865F2/discord-logo.png" alt="Discord" width="30" style="vertical-align:middle; border:0; outline:none; text-decoration:none;" />
                    </a>
                    <a href="https://x.com/BGG_Chain" style="margin:0 6px; display:inline-block;" title="X">
                      <img src="https://img.icons8.com/ios-filled/50/000000/twitterx.png" alt="X" width="30" style="vertical-align:middle; border:0; outline:none; text-decoration:none;" />
                    </a>
                  </div>
                  <div style="text-align:center;">
                    Have questions?
                    <a href="mailto:customer@bitgoget.com" style="text-decoration:none; font-weight:500; color:#111827;">Contact support</a>
                  </div>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </center>
  </body>
</html>`;
}
