import { CSSProperties } from "react";
import { DefaultToastOptions } from "react-hot-toast";

const options: DefaultToastOptions = {
    style: {
        accentColor: 'oklch(var(--a))',
        backgroundColor: 'oklch(var(--b2))',
        color: 'oklch(var(--s))',
        border: '1px solid oklch(var(--s))',
    },

   position: "bottom-center",
}

const containerStyle: CSSProperties = {
    bottom: 'calc(var(--input-size) + 20px)'
}


export default {
    options,
    containerStyle
}