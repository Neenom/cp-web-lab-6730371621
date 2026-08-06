import { fireEvent, render, screen } from "@testing-library/react";

import { GreetForm } from "./greet-form";

function mockFetchOnce(body: unknown, ok = true) {
  const mockFetch = jest.fn();
  if (ok) {
    mockFetch.mockResolvedValue({ json: jest.fn().mockResolvedValue(body) });
  } else {
    mockFetch.mockRejectedValue(new Error("network down"));
  }
  global.fetch = mockFetch as unknown as typeof fetch;
  return mockFetch;
}

describe("GreetForm", () => {
  it("shows the greeting returned by the API", async () => {
    const mockFetch = mockFetchOnce({ message: "Hello, Ann!" });

    render(<GreetForm />);
    fireEvent.change(screen.getByLabelText("Your name"), {
      target: { value: "Ann" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Greet me" }));

    expect(await screen.findByText("Hello, Ann!")).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledWith("/api/greet?name=Ann");
  });

  it("asks for a default greeting when no name is given", async () => {
    const mockFetch = mockFetchOnce({ message: "Hello, friend!" });

    render(<GreetForm />);
    fireEvent.click(screen.getByRole("button", { name: "Greet me" }));

    expect(await screen.findByText("Hello, friend!")).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledWith("/api/greet?name=");
  });

  it("shows an error message when the request fails", async () => {
    mockFetchOnce(null, false);

    render(<GreetForm />);
    fireEvent.click(screen.getByRole("button", { name: "Greet me" }));

    expect(
      await screen.findByText("Could not reach the greeting service"),
    ).toBeInTheDocument();
  });
});
