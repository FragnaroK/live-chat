import { CSSProperties } from "react";
import { DefaultToastOptions } from "react-hot-toast";

const options: DefaultToastOptions = {
    style: {
        accentColor: 'var(--accent)',
        backgroundColor: 'var(--color-base-200)',
        color: 'var(--secondary)',
        border: '1px solid var(--secondary)',
    },

   position: "bottom-center",
} as const

const containerStyle: CSSProperties = {
    bottom: 'calc(var(--input-size) + 55px)'
} as const


export default {
    options,
    containerStyle
}