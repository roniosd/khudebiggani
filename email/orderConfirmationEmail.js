export const orderConfirmationEmail = (order) => {
  const products = order?.products || [];
  const address = order?.address || {};
  const orderNumber = order?.orderId || order?._id || "N/A";
  const subtotal = products.reduce(
    (sum, product) =>
      sum + Number(product?.price || 0) * Number(product?.quantity || 1),
    0,
  );
  const shippingCharge = Number(order?.shippingcharge || 0);
  const totalAmount = Number(order?.amount || subtotal + shippingCharge);
  const formatPrice = (amount) =>
    `Tk.${Number(amount || 0).toLocaleString("en-BD")}`;

  const productRows = products
    .map(
      (product) => `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #edf0f5;">
            <p style="margin:0;color:#1f2937;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;line-height:150%;">${product?.productName || "Product"}</p>
            <p style="margin:3px 0 0;color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:150%;">${product?.author || ""}</p>
          </td>
          <td align="center" style="padding:14px 8px;border-bottom:1px solid #edf0f5;color:#4b5563;font-family:Arial,Helvetica,sans-serif;font-size:13px;">${product?.quantity || 1}</td>
          <td align="right" style="padding:14px 0;border-bottom:1px solid #edf0f5;color:#1f2937;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;">${formatPrice(Number(product?.price || 0) * Number(product?.quantity || 1))}</td>
        </tr>
      `,
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml">
<head>
  <title>Order Confirmation</title>
  <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />
  <meta content="width=device-width, initial-scale=1.0" name="viewport" />
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
    }

    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: inherit !important;
    }

    #MessageViewBody a {
      color: inherit;
      text-decoration: none;
    }

    p {
      line-height: inherit;
    }

    @media (max-width:620px) {
      .row-content {
        width: 100% !important;
      }

      .mobile-padding {
        padding-left: 18px !important;
        padding-right: 18px !important;
      }

      .summary-column {
        display: block !important;
        width: 100% !important;
      }
    }
  </style>
</head>

<body class="body" style="background-color:#f4f7fb;margin:0;padding:0;-webkit-text-size-adjust:none;text-size-adjust:none;">
  <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f4f7fb;mso-table-lspace:0pt;mso-table-rspace:0pt;" width="100%">
    <tbody>
      <tr>
        <td>
          <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f4f7fb;mso-table-lspace:0pt;mso-table-rspace:0pt;padding:40px 0;" width="100%">
            <tbody>
              <tr>
                <td>
                  <table align="center" border="0" cellpadding="0" cellspacing="0" class="row-content" role="presentation" style="background-color:#ffffff;border-radius:8px;color:#000000;margin:0 auto;mso-table-lspace:0pt;mso-table-rspace:0pt;overflow:hidden;width:600px;" width="600">
                    <tbody>
                      <tr>
                        <td style="background-color:#111827;padding:30px 32px;text-align:center;">
                          <img alt="Bookmark" src="https://bookmark.com.bd/default/logo.png" style="border:0;display:block;height:auto;margin:0 auto;max-width:150px;width:100%;" width="150" />
                          <h1 style="color:#ffffff;font-family:Tahoma,Verdana,Segoe,sans-serif;font-size:26px;font-weight:700;line-height:120%;margin:18px 0 6px;text-align:center;">Order Confirmed</h1>
                          <p style="color:#d1d5db;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:150%;margin:0;text-align:center;">Thank you for your order. We have received it and will keep you updated.</p>
                        </td>
                      </tr>

                      <tr>
                        <td class="mobile-padding" style="padding:28px 32px 10px;">
                          <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
                            <tr>
                              <td class="summary-column" style="padding:0 8px 16px 0;width:50%;" width="50%">
                                <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f9fafb;border:1px solid #edf0f5;border-radius:8px;" width="100%">
                                  <tr>
                                    <td style="padding:16px;">
                                      <p style="color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:.5px;line-height:150%;margin:0;text-transform:uppercase;">Order Number</p>
                                      <p style="color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;line-height:150%;margin:4px 0 0;">#${orderNumber}</p>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              <td class="summary-column" style="padding:0 0 16px 8px;width:50%;" width="50%">
                                <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f9fafb;border:1px solid #edf0f5;border-radius:8px;" width="100%">
                                  <tr>
                                    <td style="padding:16px;">
                                      <p style="color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:.5px;line-height:150%;margin:0;text-transform:uppercase;">Payment Method</p>
                                      <p style="color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;line-height:150%;margin:4px 0 0;text-transform:capitalize;">${order?.paymentMode || "N/A"}</p>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>

                      <tr>
                        <td class="mobile-padding" style="padding:8px 32px 0;">
                          <h2 style="color:#111827;font-family:Tahoma,Verdana,Segoe,sans-serif;font-size:18px;font-weight:700;line-height:140%;margin:0 0 12px;">Order Summary</h2>
                          <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
                            <thead>
                              <tr>
                                <th align="left" style="border-bottom:1px solid #dfe3ea;color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;padding:0 0 10px;text-transform:uppercase;">Item</th>
                                <th align="center" style="border-bottom:1px solid #dfe3ea;color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;padding:0 8px 10px;text-transform:uppercase;">Qty</th>
                                <th align="right" style="border-bottom:1px solid #dfe3ea;color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;padding:0 0 10px;text-transform:uppercase;">Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              ${productRows}
                            </tbody>
                          </table>
                        </td>
                      </tr>

                      <tr>
                        <td class="mobile-padding" style="padding:18px 32px 0;">
                          <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
                            <tr>
                              <td style="color:#4b5563;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:150%;padding:4px 0;">Subtotal</td>
                              <td align="right" style="color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;line-height:150%;padding:4px 0;">${formatPrice(subtotal)}</td>
                            </tr>
                            <tr>
                              <td style="color:#4b5563;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:150%;padding:4px 0;">Shipping</td>
                              <td align="right" style="color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;line-height:150%;padding:4px 0;">${formatPrice(shippingCharge)}</td>
                            </tr>
                            <tr>
                              <td style="border-top:1px solid #edf0f5;color:#111827;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;line-height:150%;padding:14px 0 0;">Total</td>
                              <td align="right" style="border-top:1px solid #edf0f5;color:#7747FF;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:700;line-height:150%;padding:14px 0 0;">${formatPrice(totalAmount)}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>

                      <tr>
                        <td class="mobile-padding" style="padding:28px 32px 20px;">
                          <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f9fafb;border:1px solid #edf0f5;border-radius:8px;" width="100%">
                            <tr>
                              <td style="padding:18px;">
                                <h3 style="color:#111827;font-family:Tahoma,Verdana,Segoe,sans-serif;font-size:16px;font-weight:700;line-height:140%;margin:0 0 8px;">Shipping Details</h3>
                                <p style="color:#4b5563;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:160%;margin:0;">
                                  <strong>${address?.fullName || "Customer"}</strong><br />
                                  ${address?.address || ""}${address?.city ? `, ${address.city}` : ""}${address?.districts ? `, ${address.districts}` : ""}<br />
                                  ${address?.division || ""}${address?.postcode ? ` - ${address.postcode}` : ""}<br />
                                  ${address?.phone || ""}${address?.email ? `<br />${address.email}` : ""}
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>

                      <tr>
                        <td style="background-color:#f9fafb;padding:20px 32px;text-align:center;">
                          <p style="color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:150%;margin:0;">We will notify you when your order is ready to ship.</p>
                          <p style="color:#6b7280;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:150%;margin:8px 0 0;">Thank you,<br /><a href="https://bookmark.com.bd" style="color:#7747FF;text-decoration:none;" target="_blank">Bookmark</a></p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>
  `;

  return html;
};
