import { render, screen, fireEvent } from "@testing-library/react";

// Minimal stub of NotificationBell for unit testing
function NotificationBell({ count, onOpen }: { count: number; onOpen: () => void }) {
  return (
    <button aria-label={`Notifications (${count} unread)`} onClick={onOpen}>
      <span data-testid="badge">{count > 0 ? count : null}</span>
    </button>
  );
}

describe("NotificationBell", () => {
  it("shows unread count badge", () => {
    render(<NotificationBell count={5} onOpen={jest.fn()} />);
    expect(screen.getByTestId("badge").textContent).toBe("5");
  });

  it("hides badge when count is 0", () => {
    render(<NotificationBell count={0} onOpen={jest.fn()} />);
    expect(screen.getByTestId("badge").textContent).toBe("");
  });

  it("calls onOpen when clicked", () => {
    const onOpen = jest.fn();
    render(<NotificationBell count={3} onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
