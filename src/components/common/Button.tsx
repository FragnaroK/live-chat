import classNames from "classnames";
import React, { FC } from "react";
import With from "./With";
import { ExtendedCSSProperties } from "@App/types/common";


interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    tooltip?: string;
    tooltipClassName?: string;
    tooltipPos?: "top" | "bottom" | "right" | "left";
    style?: ExtendedCSSProperties;
}

const Button: FC<ButtonProps> = React.memo(({ children, tooltip, tooltipPos = 'top', tooltipClassName, className, ...props }) => {

    const classMap = {
        top: "lg:tooltip-top",
        right: "lg:tooltip-right",
        bottom: "lg:tooltip-bottom",
        left: "lg:tooltip-left"
    }
    return (
        <With tag={{ name: 'div' }} onlyIf={!!tooltip} className={classNames("lg:tooltip", tooltipClassName, { [classMap[tooltipPos]]: tooltipPos })} data-tip={tooltip}>
            <button className={classNames("btn cursor-pointer pointer-events-auto", className)} {...props}>
                <span>
                    {children}
                </span>
            </button>
        </With>
    )
})


export default Button;