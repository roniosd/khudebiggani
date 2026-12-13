const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export const reviewSubmittedEmail = ({
  authorName,
  bookName,
  readerName,
  rating,
  review,
  reviewUrl,
}) => {
  const reviewPreview = String(review || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Book Review</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:20px 12px;background:#f4f7fb;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;">
          <tr>
            <td style="padding:20px 24px;background:#111827;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;">New Review Submitted</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px;">
              <p style="margin:0 0 10px;font-size:16px;line-height:1.6;">Dear ${escapeHtml(authorName || "Author")},</p>
              <p style="margin:0 0 14px;font-size:16px;line-height:1.6;">A reader has submitted a new review for your book, <strong>${escapeHtml(bookName)}</strong>.</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
                <tr>
                  <td style="padding:14px;">
                    <p style="margin:0 0 8px;"><strong>Reviewer:</strong> ${escapeHtml(readerName || "Anonymous")}</p>
                    <p style="margin:0 0 10px;"><strong>Rating:</strong> ${escapeHtml(rating || "N/A")}/5</p>
                    <p style="margin:0 0 6px;"><strong>Review:</strong></p>
                    <div style="margin:0;line-height:1.6;">${escapeHtml(reviewPreview.slice(0, 150))}${reviewPreview.length > 150 ? "..." : ""}</div>
                  </td>
                </tr>
              </table>
              ${reviewUrl ? `<p style="margin:16px 0 0;text-align:center;"><a href="${escapeHtml(reviewUrl)}" style="display:inline-block;padding:10px 16px;background:#7747ff;border-radius:6px;color:#ffffff;text-decoration:none;font-weight:700;">View Review</a></p>` : ""}
              <p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#6b7280;">Best regards,<br />Bookmark Team</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return html;
};
