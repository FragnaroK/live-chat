import React, { FC } from 'react'
import DelayedWarningAlert from './DelayedWarningAlert';

interface LoaderProps {
    label?: string;
    warning?: string;
}

export const Loader: FC<LoaderProps> = React.memo(({ label, warning }) => (
    <section className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center'>
        <span className="loading loading-spinner loading-lg"></span>
        {label && <p>{label}</p>}
        {warning && <DelayedWarningAlert text={warning} />}
    </section>
))
