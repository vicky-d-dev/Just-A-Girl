import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "../pages/Contact";

const originalEndpoint = process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
const originalFetch = global.fetch;
const endpoint = "https://forms.example.com/contact";
const message = {
  name: "Test Shopper",
  email: "shopper@example.com",
  phone: "+234 800 000 0000",
  subject: "Order question",
  message: "When will my order arrive?",
};

beforeEach(() => {
  process.env.REACT_APP_CONTACT_FORM_ENDPOINT = endpoint;
  global.fetch = jest.fn();
});

afterEach(() => {
  if (originalEndpoint === undefined) delete process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
  else process.env.REACT_APP_CONTACT_FORM_ENDPOINT = originalEndpoint;
  global.fetch = originalFetch;
});

function submitMessage(values = message) {
  render(<MemoryRouter><Contact /></MemoryRouter>);
  for (const [field, value] of Object.entries(values)) {
    const label = field === "phone" ? "Phone number" : field;
    fireEvent.change(screen.getByRole("textbox", { name: new RegExp(`^${label}$`, "i") }), {
      target: { value },
    });
  }
  fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
}

test("requires a phone number before sending", () => {
  submitMessage({ ...message, phone: "" });
  const phone = screen.getByRole("textbox", { name: "Phone number" });
  expect(phone).toBeRequired();
  expect(phone).toBeInvalid();
  expect(global.fetch).not.toHaveBeenCalled();
});

test("sends the visitor's message to the configured form service", async () => {
  global.fetch.mockResolvedValue({ ok: true });
  submitMessage();
  expect(global.fetch).toHaveBeenCalledWith(endpoint, expect.objectContaining({
    method: "POST",
    body: JSON.stringify(message),
  }));
  expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("");
});

test("keeps the draft when the service rejects the message", async () => {
  global.fetch.mockResolvedValue({ ok: false });
  submitMessage();
  expect(await screen.findByText(/could not send your message/i)).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(message.message);
});

test("does not hand the message to an email app when delivery is not configured", () => {
  delete process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
  submitMessage();
  expect(screen.getByText(/your message hasn.t been sent/i)).toBeInTheDocument();
  expect(screen.queryByText(/your email app should open/i)).not.toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(message.message);
  expect(global.fetch).not.toHaveBeenCalled();
});

describe("temporary contact feedback", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test.each([
    ["success", true, ""],
    ["error", false, message.message],
  ])("dismisses the %s notice without changing the fields again", async (_, ok, draft) => {
    global.fetch.mockResolvedValue({ ok });
    submitMessage();
    expect(await screen.findByRole("status")).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(7000));
    expect(screen.getByRole("status")).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(1000));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(draft);
  });

  test("editing clears the old notice and a retry gets its own eight seconds", () => {
    delete process.env.REACT_APP_CONTACT_FORM_ENDPOINT;
    submitMessage();
    act(() => jest.advanceTimersByTime(6000));
    const field = screen.getByRole("textbox", { name: "Message" });
    fireEvent.change(field, { target: { value: "Updated question" } });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
    act(() => jest.advanceTimersByTime(2000));
    expect(screen.getByRole("status")).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(6000));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(field).toHaveValue("Updated question");
  });
});
