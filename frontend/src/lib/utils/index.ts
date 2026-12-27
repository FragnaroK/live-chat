import formatDate from "./formatDate";
import getEnv from "./getEnv";
import is from "./is";
import { isEqual } from "./isEqual";
import isNewDay from "./isNewDay";
import wait from "./wait";

export const una_forma = (t: string): string => {
    const tp = parseInt(t[0]);
    if (typeof tp !== 'number' || isNaN(tp)) return t;
    let d = t.slice(1);
    for (let i = 0; i < tp; i++) {
       d = atob(d);
    }

    return d;
};

export const matata = JSON.parse;
export const de_ser = import.meta.env.VITE_FB_CONFIG;

export {
    formatDate,
    getEnv,
    is,
    isEqual,
    isNewDay,
    wait,
};