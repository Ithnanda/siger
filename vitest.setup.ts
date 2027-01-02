import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Testing Library hanya membersihkan otomatis bila Vitest memakai `globals: true`.
afterEach(cleanup);

// jsdom belum punya showModal/close. Tiruan ini hanya membuka dan menutup; perilaku asli
// (Escape, fokus terkunci, fokus kembali) diuji di Playwright (tests/e2e/tampilan/kerangka.spec.ts).
if (typeof HTMLDialogElement.prototype.showModal !== "function") {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute("open")) return;
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}
