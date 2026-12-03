import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductProvider from "../products/ProductContext";
import Cart from "../pages/Cart";

jest.mock("../products/products", () => [
  { id: 1, name: "Bag", price: "4,000" },
  { id: 2, name: "Scarf", price: "1,500" },
]);

const savedCart = () => JSON.parse(localStorage.getItem("jag-cart"));

function openCart() {
  return render(
    <MemoryRouter>
      <ProductProvider><Cart /></ProductProvider>
    </MemoryRouter>
  );
}

beforeEach(() => localStorage.clear());

test("keeps only available products in quantities, totals and storage after reopening", () => {
  const bag = { productId: 1, quantity: 2 };
  const scarf = { productId: 2, quantity: 1 };
  const removed = { productId: 99, quantity: 5 };
  localStorage.setItem("jag-cart", JSON.stringify([bag, removed, scarf]));
  const cart = openCart();

  function expectCart(bagQuantity, bagSubtotal, orderTotal) {
    const rows = screen.getAllByRole("article");
    expect(rows).toHaveLength(2);
    const [bagRow, scarfRow] = rows.map(row => within(row));
    expect(bagRow.getByRole("heading", { name: "Bag" })).toBeInTheDocument();
    expect(bagRow.getByText(String(bagQuantity))).toBeInTheDocument();
    expect(bagRow.getByText(`Subtotal: ₦${bagSubtotal}`)).toBeInTheDocument();
    expect(scarfRow.getByRole("heading", { name: "Scarf" })).toBeInTheDocument();
    expect(scarfRow.getByText("1")).toBeInTheDocument();
    expect(scarfRow.getByText("Subtotal: ₦1,500")).toBeInTheDocument();
    expect(screen.getByText(`${bagQuantity + 1} items`)).toBeInTheDocument();
    const summary = within(screen.getByRole("complementary"));
    expect(summary.getByText(String(bagQuantity + 1))).toBeInTheDocument();
    expect(summary.getByText(`₦${orderTotal}`)).toBeInTheDocument();
    expect(savedCart()).toEqual([{ ...bag, quantity: bagQuantity }, scarf]);
  }

  expectCart(2, "8,000", "9,500");
  fireEvent.click(within(screen.getAllByRole("article")[0]).getByRole("button", { name: "+" }));
  expectCart(3, "12,000", "13,500");
  cart.unmount();
  openCart();
  expectCart(3, "12,000", "13,500");
});

test("clears a saved cart when its last product has left the catalog", () => {
  localStorage.setItem("jag-cart", JSON.stringify([{ productId: 99, quantity: 3 }]));
  openCart();

  expect(screen.getByRole("heading", { name: "Your cart is empty." })).toBeInTheDocument();
  expect(savedCart()).toEqual([]);
  expect(screen.getByText("0 items")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Proceed to Checkout" })).not.toBeInTheDocument();
});
