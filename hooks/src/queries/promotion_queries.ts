// ./queries/promotion_queries.ts

export const GET_ACTIVE_PROMOTIONS = `
  SELECT * FROM promotions
  WHERE start_date <= datetime('now') AND end_date >= datetime('now');
`;

export const VALIDATE_COUPON_CODE = `
  SELECT * FROM coupons
  WHERE code = ? AND is_active = 1;
`;

export const APPLY_DISCOUNT = `
  UPDATE orders
  SET discount_amount = ?, final_total = total_amount - ?
  WHERE id = ?;
`;
