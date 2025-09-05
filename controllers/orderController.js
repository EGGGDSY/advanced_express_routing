import { orders } from "../data/orders.js";

export const getOrders = (req, res) => {
  let result = [...orders];
  const { status, minTotal, maxTotal } = req.query;

  // filter by status (pending, shipped, completed, etc.)
  if (status) {
    result = result.filter(o => o.status.toLowerCase() === status.toLowerCase());
  }

  // filter by total amount range
  if (minTotal && maxTotal) {
    const min = parseFloat(minTotal);
    const max = parseFloat(maxTotal);
    result = result.filter(o => o.totalAmount >= min && o.totalAmount <= max);
  }

  res.json(result);
};
