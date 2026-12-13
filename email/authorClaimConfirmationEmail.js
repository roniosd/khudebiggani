const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export const authorClaimConfirmationEmail = ({ authorName }) => `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:'Noto Sans Bengali',Arial,Helvetica,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:20px 12px;background:#f4f7fb;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="padding:20px 24px;background:#111827;text-align:center;">
                <h1 style="margin:0;color:#ffffff;font-size:24px;">লেখক প্রোফাইল নিশ্চিতকরণ</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <p style="margin:0 0 12px;font-size:16px;line-height:1.8;">প্রিয় ${escapeHtml(authorName || "লেখক")},</p>
                <p style="margin:0 0 14px;font-size:16px;line-height:1.8;">অভিনন্দন! আপনার লেখক প্রোফাইল দাবির অনুরোধটি সফলভাবে অনুমোদিত হয়েছে।</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 14px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
                  <tr>
                    <td style="padding:14px 16px;font-size:15px;line-height:1.8;">
                      <p style="margin:0 0 6px;"><strong>লেখকের নাম:</strong> ${escapeHtml(authorName || "")}</p>
                      <p style="margin:0;"><strong>অনুরোধের অবস্থা:</strong> অনুমোদিত</p>
                    </td>
                  </tr>
                </table>
                <p style="margin:0;font-size:16px;line-height:1.8;">এখন থেকে আপনি আপনার লেখক প্রোফাইলের তথ্য পরিচালনা করতে পারবেন। প্রোফাইলের তথ্য সঠিক ও হালনাগাদ রাখার জন্য অনুরোধ করা হলো।</p>
                <p style="margin:14px 0 0;font-size:15px;line-height:1.8;color:#4b5563;">কোনো সহায়তার প্রয়োজন হলে অনুগ্রহ করে বুকমার্ক টিমের সঙ্গে যোগাযোগ করুন।</p>
                <p style="margin:18px 0 0;font-size:14px;line-height:1.8;color:#6b7280;">শুভেচ্ছান্তে,<br />বুকমার্ক টিম</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
