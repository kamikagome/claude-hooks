// ./queries/review_queries.ts

export const GET_REVIEWS_BY_PRODUCT = `
  SELECT r.*, c.first_name
  FROM reviews r
  JOIN customers c ON r.customer_id = c.id
  WHERE r.product_id = ?
  ORDER BY r.created_at DESC;
`;

export const ADD_REVIEW = `
  INSERT INTO reviews (product_id, customer_id, rating, comment)
  VALUES (?, ?, ?, ?);
`;

export const GET_AVERAGE_RATING = `
  SELECT AVG(rating) as average_rating
  FROM reviews
  WHERE product_id = ?;
`;
