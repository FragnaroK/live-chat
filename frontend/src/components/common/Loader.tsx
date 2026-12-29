import React, { FC } from 'react'
import DelayedWarningAlert from './DelayedWarningAlert';
import classNames from 'classnames';
import { DefaultProps } from '@Types/common';

interface LoaderProps extends Omit<DefaultProps, "user"> {
    label?: string;
    warning?: string;
    absolute?: boolean;
    warningDelay?: number;
}

const Loader: FC<LoaderProps> = React.memo(({ label, warning, warningDelay = 10000, absolute = true, className }) => {

    const absoluteClassname = 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col justify-center align-middle items-center'

    return (
        <section className={classNames(className, { [`${absoluteClassname}`]: absolute })}>
            <span className={classNames("loading loading-spinner", { "loading-lg mb-2.5": absolute })}></span>
            {label && <p className='flex justify-center align-middle items-center pl-2'>{label}</p>}
            {/* <DelayedWarningAlert text={warning ?? ""} className='mt-5 max-w-3/4' delay={0}/> */}
            {warning && <DelayedWarningAlert text={warning} delay={warningDelay} className='mt-5 max-w-3/4' />}
        </section>
    )
})

export default Loader;
