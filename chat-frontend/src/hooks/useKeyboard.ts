import { useState, useCallback } from 'react';
import Logger from 'node-logger-web';
import Keyboard from '@Const/keyboard';

const log = new Logger('Hook<useKeyboard>', import.meta.env.VITE_LOGGING === 'true');

export default function useKeyboard(onSend: () => void, sendOnEnter: boolean) {
    const [isShiftPressed, setIsShiftPressed] = useState(false);

    const onKeyUp = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        log.d('Key up: ', e.key, isShiftPressed);
        switch (e.key) {
            case Keyboard.Key.ENTER:
                if (!isShiftPressed && sendOnEnter) onSend();
                return;
            case Keyboard.Key.SHIFT:
                setIsShiftPressed(false);
                return;
            default:
                return;
        }
    }, [isShiftPressed, sendOnEnter, onSend]);

    const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        log.d('Key down: ', e.key);
        if (e.key === Keyboard.Key.SHIFT) setIsShiftPressed(true);
    };

    return { onKeyDown, onKeyUp };
}
