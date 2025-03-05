import { DefaultProps } from "@Types/common";
import classNames from "classnames";
import { FC, JSX } from "react";


interface WithProps extends Omit<DefaultProps, "user"> {
    tag: { name: keyof JSX.IntrinsicElements },
    onlyIf: boolean,
    [key: string]: any;
}

const With: FC<WithProps> = ({ tag, children, onlyIf, className, ...props }) => onlyIf ? (
    <tag.name className={classNames("pointer-events-none", className)} {...props}>
        {children}
    </tag.name>
) : children


export default With;