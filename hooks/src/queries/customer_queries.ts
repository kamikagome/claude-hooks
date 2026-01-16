// ./queries/customer_queries.ts

export const GET_CUSTOMER_BY_ID = `
  SELECT * FROM customers WHERE id = ?;
`;

export const GET_CUSTOMER_BY_EMAIL = `
  SELECT * FROM customers WHERE email = ?;
`;

export const UPDATE_CUSTOMER_PROFILE = `
  UPDATE customers
  SET first_name = ?, last_name = ?, phone = ?
  WHERE id = ?;
`;

export const DELETE_CUSTOMER = `
  DELETE FROM customers WHERE id = ?;
`;
