import { createElement, type ReactNode } from "react";
type LinkProps = { to: string; hash?: string; activeProps?: { className?: string }; className?: string; children?: ReactNode; [k: string]: unknown };
const here = () => (typeof window === "undefined" ? (globalThis as { __NT_PATH?: string }).__NT_PATH || "/" : window.location.pathname.replace(/\/$/, "") || "/");
export function Link({ to, hash, activeProps, className, ...r }: LinkProps) {
  const on = activeProps && here() === to;
  const cls = [className, on ? activeProps!.className : ""].filter(Boolean).join(" ") || undefined;
  return createElement("a", { href: to + (hash ? "#" + hash : ""), className: cls, ...r });
}
export function createFileRoute(_path: string) {
  return <T extends object>(o: T) => ({ ...o, useLoaderData: () => ({ cc: currentCC() }) });
}
export function currentCC(): string {
  if (typeof window === "undefined") return (globalThis as { __NT_CC?: string }).__NT_CC || "ES";
  const cc = (document.documentElement.dataset.cc || "").toUpperCase();
  return /^[A-Z]{2}$/.test(cc) ? cc : "ES";
}
