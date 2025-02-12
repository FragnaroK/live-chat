import { useState, useRef, useEffect } from "react";

export default function useDelay(ms: number = 8000) {
    const [show, setShow] = useState<boolean>(false);
    const timeout = useRef<NodeJS.Timeout>(null);

    useEffect(() => {
        if (timeout.current || show) return;

        timeout.current = setTimeout(() => {
            setShow(true);
        }, ms);

    }, [show, ms])

    return { show, timeout }
}