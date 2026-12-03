import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductProvider from "../products/ProductContext";
import ShopCategory from "../pages/ShopCategory";

// Thirteen products give us a second page even if the real catalog changes.
jest.mock("../products/products", () =>
  Array.from({ length: 13 }, (_, index) => ({
    id: index + 1,
    name: `Accessory ${index + 1}`,
    category: "Accessories",
    price: "1,000",
  }))
);

function openCategory() {
  localStorage.clear();
  render(
    <MemoryRouter>
      <ProductProvider>
        <ShopCategory category="Accessories" />
      </ProductProvider>
    </MemoryRouter>
  );
}

test("the magnifier focuses the field and Return keeps the matching products", () => {
  openCategory();
  fireEvent.click(screen.getByRole("button", { name: "Open product search" }));
  const field = screen.getByRole("searchbox");
  expect(field).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Search" })).not.toBeInTheDocument();

  fireEvent.change(field, { target: { value: "Accessory 13" } });
  expect(screen.getByRole("button", { name: /Accessory 13.*1,000/ })).toBeInTheDocument();
  fireEvent.submit(field);
  expect(screen.queryByRole("button", { name: /Accessory 13.*1,000/ })).not.toBeInTheDocument();
  expect(field).not.toHaveFocus();
  expect(field).toHaveValue("Accessory 13");
  expect(screen.getByRole("heading", { name: "Accessory 13" })).toBeInTheDocument();
});

test("cart and wishlist actions keep the shopper on page two", () => {
  openCategory();
  fireEvent.click(screen.getByRole("button", { name: "2" }));

  function expectPageTwo() {
    expect(screen.getByText("Showing 13-13 of 13 items")).toBeInTheDocument();
    const product = within(screen.getByRole("article"));
    expect(product.getByRole("heading", { name: "Accessory 13" })).toBeInTheDocument();
  }

  expectPageTwo();
  fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));
  expect(JSON.parse(localStorage.getItem("jag-cart"))).toEqual([{ productId: 13, quantity: 1 }]);
  expectPageTwo();

  fireEvent.click(screen.getByRole("button", { name: "Save Accessory 13 for later" }));
  expect(JSON.parse(localStorage.getItem("jag-wishlist"))).toEqual([13]);
  expectPageTwo();
});
