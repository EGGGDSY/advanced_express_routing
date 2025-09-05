import { products } from "../data/products.js";

export const getProducts = (req, res) => {
  let result = [...products];
  const { name, description, priceMin, priceMax, stockMin, stockMax } = req.query;

  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }

  if (description) {
    result = result.filter(p => p.description.toLowerCase().includes(description.toLowerCase()));
  }

  if (priceMin && priceMax) {
    result = result.filter(
      p => p.price >= parseFloat(priceMin) && p.price <= parseFloat(priceMax)
    );
  }

  if (stockMin && stockMax) {
    result = result.filter(
      p => p.stock >= parseInt(stockMin) && p.stock <= parseInt(stockMax)
    );
  }

  res.json(result);
};
