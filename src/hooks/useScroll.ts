import { RefObject, useCallback, useEffect, useState } from "react";

export default function useScroll(container: RefObject<HTMLElement | null>) {
	const [onTop, setOnTop] = useState<boolean>(false);

	const goToTop = useCallback((delay: number = 0) => {
		if (!container.current) return;
		if (container.current.scrollTop >= -50) {
			if (!onTop) setOnTop(true);
			return;
		}

		setTimeout(() => {
			container.current?.scrollTo({ top: 0, behavior: "smooth" });
		}, delay)
	}, [container, onTop]);

	const onScroll = useCallback(() => {
		if (!container.current) return;
		// Messages container should be reversed so instead of `<= 50` should be `>= -50`
		const isOnTop = container.current.scrollTop >= -50;

		if (isOnTop !== onTop) {
			setOnTop(isOnTop);
		}
	}, [container.current, onTop]);

	useEffect(() => {
		if (!container.current) return;
		const element = container.current;
		element.addEventListener("scroll", onScroll);
		return () => {
			element.removeEventListener("scroll", onScroll);
		};
	}, [container, onScroll]);

	return { onTop, goToTop };
}
