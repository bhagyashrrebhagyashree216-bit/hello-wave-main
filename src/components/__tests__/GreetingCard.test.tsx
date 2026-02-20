import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GreetingCard } from "@/components/GreetingCard";

// Mock canvas
beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    createRadialGradient: vi.fn(() => ({
      addColorStop: vi.fn(),
    })),
    set globalAlpha(_v: number) {},
    set fillStyle(_v: string | CanvasGradient) {},
    set strokeStyle(_v: string) {},
    set lineWidth(_v: number) {},
    set font(_v: string) {},
    set textAlign(_v: string) {},
  })) as unknown as typeof HTMLCanvasElement.prototype.getContext;
});

describe("GreetingCard", () => {
  it("renders the label 'Enter Your Name'", () => {
    render(<GreetingCard />);
    expect(screen.getByText("Enter Your Name")).toBeInTheDocument();
  });

  it("renders input with correct placeholder", () => {
    render(<GreetingCard />);
    const input = screen.getByPlaceholderText("Type your name here");
    expect(input).toBeInTheDocument();
  });

  it("renders Greet button", () => {
    render(<GreetingCard />);
    expect(screen.getByText("Greet")).toBeInTheDocument();
  });

  it("button is disabled when input is empty", () => {
    render(<GreetingCard />);
    const button = screen.getByTestId("greet-button");
    expect(button).toBeDisabled();
  });

  it("button is enabled when name is entered", () => {
    render(<GreetingCard />);
    const input = screen.getByTestId("name-input");
    fireEvent.change(input, { target: { value: "Alice" } });
    const button = screen.getByTestId("greet-button");
    expect(button).not.toBeDisabled();
  });

  it("displays greeting message after clicking Greet", () => {
    render(<GreetingCard />);
    const input = screen.getByTestId("name-input");
    fireEvent.change(input, { target: { value: "Bob" } });
    fireEvent.click(screen.getByTestId("greet-button"));
    expect(screen.getByTestId("greeting-message")).toHaveTextContent("Hello, Bob!");
  });

  it("triggers an animation on greet", () => {
    render(<GreetingCard />);
    fireEvent.change(screen.getByTestId("name-input"), { target: { value: "Test" } });
    fireEvent.click(screen.getByTestId("greet-button"));

    // One of the three animation canvases should be present
    const confetti = screen.queryByTestId("confetti-canvas");
    const popper = screen.queryByTestId("party-popper-canvas");
    const glow = screen.queryByTestId("glow-burst-canvas");

    const activeAnimations = [confetti, popper, glow].filter(Boolean);
    expect(activeAnimations).toHaveLength(1);
  });

  it("does not trigger overlapping animations", () => {
    render(<GreetingCard />);
    const input = screen.getByTestId("name-input");
    const button = screen.getByTestId("greet-button");

    fireEvent.change(input, { target: { value: "Test" } });
    fireEvent.click(button);
    // Click again while animation is still running
    fireEvent.click(button);

    const confetti = screen.queryAllByTestId("confetti-canvas");
    const popper = screen.queryAllByTestId("party-popper-canvas");
    const glow = screen.queryAllByTestId("glow-burst-canvas");

    const total = confetti.length + popper.length + glow.length;
    expect(total).toBe(1);
  });

  it("does not show greeting when input is whitespace only", () => {
    render(<GreetingCard />);
    fireEvent.change(screen.getByTestId("name-input"), { target: { value: "   " } });
    fireEvent.click(screen.getByTestId("greet-button"));
    expect(screen.queryByTestId("greeting-message")).not.toBeInTheDocument();
  });

  it("updates greeting when a new name is entered", () => {
    render(<GreetingCard />);
    const input = screen.getByTestId("name-input");

    fireEvent.change(input, { target: { value: "Alice" } });
    fireEvent.click(screen.getByTestId("greet-button"));
    expect(screen.getByTestId("greeting-message")).toHaveTextContent("Hello, Alice!");
  });
});
