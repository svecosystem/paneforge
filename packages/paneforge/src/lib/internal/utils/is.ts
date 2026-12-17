import type { ResizeEvent } from "../types.js";

export const isBrowser = typeof document !== "undefined";

export function isHTMLElement(element: unknown): element is HTMLElement {
	return element instanceof HTMLElement;
}

export function isKeyDown(event: ResizeEvent): event is KeyboardEvent {
	return event.type === "keydown";
}

export function isPointerEvent(event: ResizeEvent): event is PointerEvent {
	return event.type.startsWith("pointer");
}
