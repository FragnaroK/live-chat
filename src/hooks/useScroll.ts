import { RefObject, useCallback, useEffect, useState } from "react";

export default function useScroll(container: RefObject<HTMLElement | null>) {
	const [onTop, setOnTop] = useState<boolean>(false);

	const goToTop = useCallback(
		() => {
			if (!container.current) return;
			if (container.current.scrollTop === 0) {
				if (!onTop) setOnTop(true);
				return;
			}

			container.current.scrollTop = 0
		},
		[container, onTop]
	);

	const onScroll = useCallback(() => {
		if (!container.current) return;
		// Messages container should be reversed so instead of `<= 50` should be `>= -50`
		const isOnTop = container.current.scrollTop >= -50;

		if (isOnTop !== onTop) {
			return setOnTop((prev) => prev !== isOnTop ? isOnTop : prev);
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
