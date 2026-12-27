import { DefaultProps } from "@App/types/common"
import classNames from "classnames";
import { FC } from "react";

interface SwapProps extends Omit<DefaultProps, "user" | "children"> {
    from: React.ReactNode | React.ReactNode[] | string;
    to: React.ReactNode | React.ReactNode[] | string;
    swap: boolean;
    type?: 'rotate' | 'flip';
    onSwap?: () => void;
}

export const Swap: FC<SwapProps> = ({ from, to, swap = false, type = false, onSwap = () => { } }) => {
    const handleSwap = () => {
        if (onSwap) {
            onSwap();
        }
    }

    return (
        <label className={classNames('swap', { 'swap-rotate': type === 'rotate', 'swap-flip': type === 'flip' })} onClick={handleSwap}>
            <input type="checkbox" disabled checked={swap} name="swappable-content-checkbox"/>
            <span className="swap-off">{from}</span>
            <span className="swap-on">{to}</span>
        </label>
    )
}
