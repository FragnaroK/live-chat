import { CSSProperties } from "react";
import { DefaultToastOptions } from "react-hot-toast";
import Logger from "node-logger-web";

const logger = new Logger("APP", import.meta.env.VITE_LOGGING === "true");

const toast = {
	containerStyle: {
		bottom: "calc(var(--input-size) + 55px)",
	} as CSSProperties,
	options: {
		style: {
			accentColor: "var(--accent)",
			backgroundColor: "var(--color-base-200)",
			color: "var(--secondary)",
			border: "1px solid var(--secondary)",
		},

		position: "bottom-center",
	} as DefaultToastOptions,
};

const Const = {
	logger,
	toast,
} as const;

export default Const;
