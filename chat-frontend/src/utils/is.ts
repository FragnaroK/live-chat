/* eslint-disable @typescript-eslint/no-explicit-any */
const is = {
    Undefined: (value: any): value is undefined => typeof value === 'undefined',
    Null: (value: any): value is null => value === null,
    Number: (value: any): value is number => typeof value === 'number'
}

export default is;