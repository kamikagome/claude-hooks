// ./queries/analytics_queries.ts

export const GET_DAILY_REVENUE = `
  SELECT
    DATE(created_at) as date,
    SUM(total_amount) as revenue
  FROM orders
  WHERE created_at > datetime('now', '-30 days')
  GROUP BY DATE(created_at)
  ORDER BY date DESC;
`;

export const GET_NEW_USER_SIGNUPS = `
  SELECT COUNT(*) as count
  FROM customers
  WHERE created_at >= ? AND created_at <= ?;
`;

export const GET_TOP_SELLING_PRODUCTS = `
  SELECT p.name, SUM(oi.quantity) as sold
  FROM order_items oi
  JOIN products p ON oi.product_id = p.id
  GROUP BY p.name
  ORDER BY sold DESC
  LIMIT 10;
`;
