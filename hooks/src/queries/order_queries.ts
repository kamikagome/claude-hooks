// ./queries/order_queries.ts

export const CREATE_ORDER = `
  INSERT INTO orders (customer_id, total_amount, status)
  VALUES (?, ?, 'pending');
`;

export const GET_ORDERS_BY_CUSTOMER = `
  SELECT * FROM orders
  WHERE customer_id = ?
  ORDER BY created_at DESC;
`;

export const UPDATE_ORDER_STATUS = `
  UPDATE orders
  SET status = ?, updated_at = datetime('now')
  WHERE id = ?;
`;
