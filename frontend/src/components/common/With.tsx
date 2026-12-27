import { DefaultProps } from "@Types/common";
import classNames from "classnames";
import React, { FC, JSX } from "react";


interface WithProps extends Omit<DefaultProps, "user"> {
    tag: { name: keyof JSX.IntrinsicElements },
    onlyIf: boolean,
    [key: string]: any;
}

const With: FC<WithProps> = React.memo(({ tag, children, onlyIf, className, ...props }) => onlyIf ? (
    <tag.name className={classNames("pointer-events-none", className)} {...props}>
        {children}
    </tag.name>
) : children)


export default With;