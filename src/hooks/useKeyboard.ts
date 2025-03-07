import { useState, useCallback, useEffect, useRef } from "react";
import Logger from "node-logger-web";
import Keyboard from "@Const/keyboard";

const log = new Logger("Hook<useKeyboard>", import.meta.env.VITE_LOGGING === "true");

export default function useKeyboard(
	onSend?: () => void, 
	sendOnEnter?: boolean,
	onKey?: (key: string) => void, 
) {
	const [isShiftPressed, setIsShiftPressed] = useState(false);
	const [isVirtualKeyboardClosed, setIsVirtualKeyboardClosed] = useState(true);
	const prevHeight = useRef<number>(0);

    // Workaround to detect virtual keyboard - Source: https://github.com/damianoc90/useIsVirtualKeyboardOpen/
	const listener = () => {
		// Review: This needs more testing, sometimes the browser does

		// The visual viewport is the visual portion of a screen excluding on-screen keyboards,
		// areas outside of a pinch-zoom area, or any other on-screen artifact that doesn't scale with the dimensions of a page.
		const visualViewportHeight = window.visualViewport?.height;
		setIsVirtualKeyboardClosed(visualViewportHeight === prevHeight.current);
	};

	const onKeyUp = useCallback(
		(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
			log.d("Key up: ", e.key, isShiftPressed);

			onKey?.(e.key);

			switch (e.key) {
				case Keyboard.Key.ENTER:
					if (!isShiftPressed && sendOnEnter && onSend) onSend();
					return;
				case Keyboard.Key.SHIFT:
					setIsShiftPressed(false);
					return;
				default:
					return;
			}
		},
		[isShiftPressed, sendOnEnter, onSend]
	);

	const onKeyDown = useCallback(
		(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
			log.d("Key down: ", e.key);
			switch (e.key) {
				case Keyboard.Key.ENTER:
					if (!isShiftPressed && sendOnEnter) e.preventDefault();
					return;
				case Keyboard.Key.SHIFT:
					setIsShiftPressed(true);
					return;
				default:
					return;
			}
		},
		[isShiftPressed, sendOnEnter]
	);

	useEffect(() => {
		prevHeight.current = window.innerHeight;

		window.visualViewport?.addEventListener("resize", listener);
		return () => {
			window.visualViewport?.removeEventListener("resize", listener);
		};
	}, []);

	return { onKeyDown, onKeyUp, isVirtualKeyboardClosed };
}
