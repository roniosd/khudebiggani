export const orderSmsTemplates = ({ name, orderId = "" }) => ({
  ReadyToShip: `Hi ${name}, Your order ${orderId} is confirmed. We'll send you the tracking link when your order ships.`,

  Shipped: `Hi ${name}, Your order is now shipped. Please go to https://bookmark.com.bd/reader/order?id=${orderId} to track it.`,

  Delivered: `Hi ${name}, Your order ${orderId} is delivered. Hope you enjoy reading!`,

  Cancel: `Hi ${name}, Your order ${orderId} has been cancelled. If you have any questions, please contact support.`,

  returned: `Hi ${name}, Your order ${orderId} has been returned successfully. Refund will be processed as per policy.`,
});
