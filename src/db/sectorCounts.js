// Match the whole nautical miles displayed in Flights. Keep raw distances for totals.
export const sectorCountsSql = `
  COUNT(CASE WHEN ROUND(distance_nm) < 400 THEN 1 END) AS short,
  COUNT(CASE WHEN ROUND(distance_nm) BETWEEN 400 AND 1000 THEN 1 END) AS medium,
  COUNT(CASE WHEN ROUND(distance_nm) BETWEEN 1001 AND 1500 THEN 1 END) AS long,
  COUNT(CASE WHEN ROUND(distance_nm) > 1500 THEN 1 END) AS extraLong,
  COUNT(*) - COUNT(distance_nm) AS unknown
`;
