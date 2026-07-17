export const normQuery = (value = "") => value.trim().toLowerCase();

const parsePrice = (value = "0") => Number(String(value).replace(/,/g, ""));

export const searchProducts = (products, query) => {
  const term = normQuery(query);

  if (!term) {
    return products;
  }

  return products.filter((product) =>
    `${product.name} ${product.description} ${product.category}`
      .toLowerCase()
      .includes(term)
  );
};

export const sortProducts = (products, sort = "default") => {
  switch (sort) {
    case "price-low":
      return [...products].sort(
        (a, b) => parsePrice(a.price) - parsePrice(b.price)
      );
    case "price-high":
      return [...products].sort(
        (a, b) => parsePrice(b.price) - parsePrice(a.price)
      );
    case "name":
      return [...products].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return products;
  }
};
