import { RefObject, useCallback } from "react";

export default function useScroll(container: RefObject<HTMLElement | null>) {
	const goToTop = useCallback((delay: number = 0) => {
		if (!container.current) return;
		if (container.current.scrollTop >= -50) return;

		setTimeout(() => {
			container.current?.scrollTo({ top: 0, behavior: "smooth" });
		}, delay)
	}, [container]);

	return { goToTop };
}
