// ./queries/inventory_queries.ts

export const GET_PRODUCT_STOCK = `
  SELECT quantity, warehouse_location
  FROM inventory
  WHERE product_id = ?;
`;

export const UPDATE_STOCK_LEVEL = `
  UPDATE inventory
  SET quantity = quantity - ?
  WHERE product_id = ? AND quantity >= ?;
`;

export const GET_LOW_STOCK_ITEMS = `
  SELECT p.name, i.quantity
  FROM inventory i
  JOIN products p ON i.product_id = p.id
  WHERE i.quantity < ?;
`;
