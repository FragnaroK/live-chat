import classNames from "classnames";
import { FC } from "react";
import With from "./With";

interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    tooltip?: string;
    tooltipClassName?: string;
}

const Button: FC<ButtonProps> = ({ children, tooltip, tooltipClassName, className, ...props }) => (
    <With tag={{ name: 'div' }} onlyIf={!!tooltip} className={classNames("lg:tooltip", tooltipClassName)} data-tip={tooltip}>
        <button className={classNames("btn cursor-pointer pointer-events-auto", className)} {...props}>
            {children}
        </button>
    </With>
)


export default Button;