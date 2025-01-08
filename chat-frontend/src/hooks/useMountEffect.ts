import React, { useEffect, useRef } from "react";

const useMountEffect = (callback: React.EffectCallback, dependencies: React.DependencyList = []) => {
	const isFirstRender = useRef(true);
	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			return;
		}
		return callback();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, dependencies);
};

export default useMountEffect;
