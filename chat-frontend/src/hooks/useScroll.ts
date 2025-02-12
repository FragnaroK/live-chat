import { RefObject, useCallback, useEffect, useState } from "react";

export default function useScroll(container: RefObject<HTMLElement | null>) {
	const [onTop, setOnTop] = useState<boolean>(false);

	const goToTop = useCallback(
		(reverse: boolean = false) => {
			if (!container.current) return;
			if (container.current.scrollTop === 0) {
				if (!onTop) setOnTop(true);
				return;
			}

			container.current.scrollTop = container.current.scrollTop - (reverse ? 50 : -50);

			setTimeout(() => {
				goToTop();
			}, 10);
		},
		[container, onTop]
	);

	const onScroll = useCallback(() => {
		if (!container.current) return;
		const isOnTop = container.current.scrollTop === 0;

		if (onTop !== isOnTop) {
			return setOnTop(isOnTop);
		}
	}, [onTop, container]);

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
