import { useState, useRef, useEffect } from "react";

export default function useDelay(ms: number = 8000) {
    const [done, setDone] = useState<boolean>(false);
    const timeout = useRef<NodeJS.Timeout>(null);

    useEffect(() => {
        if (timeout.current || done) return;

        timeout.current = setTimeout(() => {
            setDone(true);
            timeout.current = null;
        }, ms);

    }, [done, ms])

    return { done, timeout }
}