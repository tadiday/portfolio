"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

type DialogEntry = {
  element: HTMLElement;
  close: () => void;
};

const dialogs: DialogEntry[] = [];
const focusableSelector = [
  "a[href]", "button:not(:disabled)", "input:not(:disabled)",
  "select:not(:disabled)", "textarea:not(:disabled)", "video[controls]",
  "summary", "[tabindex]:not([tabindex='-1'])",
].join(", ");

function focusableElements(dialog: HTMLElement) {
  return Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (element) => !element.closest("[inert]") && element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== "hidden",
  );
}

function focusFirst(dialog: HTMLElement) {
  (focusableElements(dialog)[0] ?? dialog).focus();
}

function handleKeyDown(event: KeyboardEvent) {
  const top = dialogs.at(-1);
  if (!top) return;

  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    top.close();
    return;
  }
  if (event.key !== "Tab") return;

  const elements = focusableElements(top.element);
  const first = elements[0];
  const last = elements.at(-1);
  const currentIndex = elements.findIndex((element) => element === document.activeElement);
  if (!first || !last) {
    event.preventDefault();
    top.element.focus();
  } else if (event.shiftKey && currentIndex <= 0) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (currentIndex === -1 || currentIndex === elements.length - 1)) {
    event.preventDefault();
    first.focus();
  }
}

function handleFocusIn(event: FocusEvent) {
  const top = dialogs.at(-1);
  if (top && event.target instanceof Node && !top.element.contains(event.target)) {
    focusFirst(top.element);
  }
}

export function useDialogFocus(
  dialogRef: RefObject<HTMLElement | null>,
  initialFocusRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useLayoutEffect(() => {
    const element = dialogRef.current;
    if (!element) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const entry: DialogEntry = { element, close: () => closeRef.current() };
    if (dialogs.length === 0) {
      document.addEventListener("keydown", handleKeyDown, true);
      document.addEventListener("focusin", handleFocusIn);
    }
    dialogs.push(entry);
    if (initialFocusRef.current) initialFocusRef.current.focus();
    else focusFirst(element);

    return () => {
      const wasTop = dialogs.at(-1) === entry;
      const index = dialogs.indexOf(entry);
      if (index !== -1) dialogs.splice(index, 1);
      if (dialogs.length === 0) {
        document.removeEventListener("keydown", handleKeyDown, true);
        document.removeEventListener("focusin", handleFocusIn);
      }
      if (wasTop && opener?.isConnected) opener.focus();
    };
  }, [dialogRef, initialFocusRef]);
}
