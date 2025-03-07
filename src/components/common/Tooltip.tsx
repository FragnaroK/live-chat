import { DefaultProps } from "@App/types/common"
import classNames from "classnames";
import React, { FC } from "react"

interface TooltipProps extends Omit<DefaultProps, "user"> {
  label: string;
  pos?: "top" | "bottom" | "right" | "left";
}

const tooltipPosition = {
  top: "tooltip-top",
  right: "tooltip-right",
  bottom: "tooltip-bottom",
  left: "tooltip-left"
}

const Tooltip: FC<TooltipProps> = React.memo(({ children, label, pos = "top", className, ...props }) => (
  <div className={classNames("tooltip", { [tooltipPosition[pos]]: pos }, className)} data-tip={label} {...props}>
    {children}
  </div>
))


export default Tooltip