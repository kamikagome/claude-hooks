// ./queries/product_queries.ts

export const GET_ALL_PRODUCTS = `
  SELECT * FROM products
  WHERE is_active = 1
  LIMIT ? OFFSET ?;
`;

export const GET_PRODUCT_DETAILS = `
  SELECT * FROM products WHERE id = ?;
`;

export const SEARCH_PRODUCTS = `
  SELECT * FROM products
  WHERE name LIKE ? OR description LIKE ?;
`;
