import React, { FC } from 'react'
import DelayedWarningAlert from './DelayedWarningAlert';

interface LoaderProps {
    label?: string;
    warning?: string;
}

export const Loader: FC<LoaderProps> = React.memo(({ label, warning }) => (
    <section className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col justify-center align-middle items-center'>
        <span className="loading loading-spinner loading-lg mb-2.5"></span>
        {label && <p>{label}</p>}
        {/* <DelayedWarningAlert text={warning ?? ""} className='mt-5 max-w-3/4' delay={0}/> */}
        {warning && <DelayedWarningAlert text={warning} className='mt-5 max-w-3/4'/>}
    </section>
))
