import _ from 'lodash';

export default function deepMerge<T>(target: Partial<T>, source: Partial<T>): T {
    return _.mergeWith(target, source, (a, b) => {
        if (_.isArray(a)) {
            return a.concat(b);
        }
    }) as T;
}
