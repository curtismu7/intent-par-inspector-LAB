// The Real-or-mock modal replaces the simulation banner (owner, 2026-11-28). This lab is mock only, so the mode is fixed.
import React from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import App from "../App.jsx";
import { installFakeServer } from "./fakeServer.js";

beforeEach(() => { window.location.hash = ""; installFakeServer(); });
afterEach(cleanup);

describe("Real-or-mock modal", () => {
  it("opens on MOCK with the lab's own line, and the old banner is gone", async () => {
    render(<App />);
    const modal = await screen.findByTestId("mode-modal");
    expect(modal).toHaveAttribute("data-mode", "mock");
    expect(modal.textContent).toMatch(/MOCK/);
    expect(modal.textContent).toMatch(/Mock only/);
    expect(modal.textContent).toMatch(/no tenant, no outbound network/);
    expect(modal.textContent).toMatch(/throwaway key/);
    await screen.findByRole("navigation", { name: "Inspector sections" });
    expect(screen.queryByTestId("banner")).toBeNull();
    expect(document.querySelector("main .banner")).toBeNull();
  });

  it("closes on Got it and does not come back after a reload in the same session", async () => {
    const { unmount } = render(<App />);
    fireEvent.click(await screen.findByTestId("mode-modal-ok"));
    expect(screen.queryByTestId("mode-modal")).toBeNull();
    unmount();
    render(<App />);
    await screen.findByRole("navigation", { name: "Inspector sections" });
    expect(screen.queryByTestId("mode-modal")).toBeNull();
  });

  it("is there while the page is still loading, so a slow server never hides it", () => {
    render(<App />);
    expect(screen.getByTestId("mode-modal")).toBeTruthy();
  });
});
