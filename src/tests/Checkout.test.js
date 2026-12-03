import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductProvider from "../products/ProductContext";
import Checkout from "../pages/Checkout";

jest.mock("../products/products", () => [
  { id: 1, name: "Bag", price: "5,000" },
  { id: 2, name: "Scarf", price: "1,000" },
  { id: 3, name: "Bracelet", price: "2,000" },
]);

function openCheckout(cart) {
  localStorage.setItem("jag-cart", JSON.stringify(cart));
  render(<MemoryRouter><ProductProvider><Checkout /></ProductProvider></MemoryRouter>);
}

test("expanding or collapsing a long order never changes the total", () => {
  openCheckout([1, 2, 3].map(productId => ({ productId, quantity: 1 })));
  expect(screen.getAllByRole("article")).toHaveLength(2);
  const toggle = screen.getByRole("button", { name: "View all items" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("heading", { name: "Bracelet" })).toBeInTheDocument();
  expect(screen.getByText("₦11,500")).toBeInTheDocument();
  fireEvent.click(toggle);
  expect(screen.queryByRole("heading", { name: "Bracelet" })).not.toBeInTheDocument();
  expect(screen.getByText("₦11,500")).toBeInTheDocument();
});

test("places a bank transfer demo order only after required details are complete", () => {
  const cart = [{ productId: 1, quantity: 2 }];
  openCheckout(cart);
  expect(screen.queryByRole("button", { name: "View all items" })).not.toBeInTheDocument();
  expect(screen.queryByRole("radio", { name: /pay on delivery/i })).not.toBeInTheDocument();
  expect(screen.getByRole("radio", { name: /card payment.*coming soon/i })).toBeDisabled();
  const placeOrder = screen.getByRole("button", { name: "Place Order" });
  fireEvent.click(placeOrder);
  expect(JSON.parse(localStorage.getItem("jag-cart"))).toEqual(cart);

  const details = {
    "First name": "Test", "Last name": "Shopper", "Email address": "shopper@example.com",
    "Phone number": "08000000000", Address: "Test street", State: "Lagos", City: "Ikeja",
  };
  for (const [label, value] of Object.entries(details)) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(placeOrder);
  expect(JSON.parse(localStorage.getItem("jag-cart"))).toEqual(cart);
  fireEvent.click(screen.getByRole("radio", { name: /bank transfer \(demo\)/i }));
  expect(screen.queryByLabelText(/upload payment receipt/i)).not.toBeInTheDocument();
  expect(screen.getByText("₦13,500")).toBeInTheDocument();
  fireEvent.click(placeOrder);
  expect(screen.getByRole("heading", { name: "Your checkout is complete." })).toBeInTheDocument();
  expect(screen.getByText("₦13,500")).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("jag-cart"))).toEqual([]);
});
