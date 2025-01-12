import pino from 'pino';
import pino_pretty from 'pino-pretty';
import { getColorizedMethod } from './textColor';

type LoggerType = 'middleware' | 'internal';

function commonPinoOptions(name: string): pino_pretty.PrettyOptions {
    return {
        ignore: 'pid,hostname',
        customColors: 'info:blue',
        // @ts-ignore
        customPrettifiers: {
            time: (timestamp) => {
                const is24HourFormat = !/AM|PM/i.test(`${timestamp}`);
                let hour;

                if (is24HourFormat) {
                    // Extract hour from a 24-hour format (e.g., "17:35:28.992")
                    hour = parseInt(`${timestamp}`.split(':')[0], 10);
                } else {
                    // Extract hour from a 12-hour format (e.g., "January 12 10:37 PM")
                    const timePart = `${timestamp}`.match(/(\d{1,2}):/)![1];
                    hour = parseInt(timePart, 10);
                    const isPM = /PM/i.test(`${timestamp}`);
                    // Convert to 24-hour format for consistent comparison
                    if (isPM && hour !== 12) {
                        hour += 12;
                    } else if (!isPM && hour === 12) {
                        hour = 0;
                    }
                }

                const icon = hour > 5 && hour < 20 ? '🔆' : '🌙';
                return `${icon}`;
            },
            level: (logLevel, key, log, { label, labelColorized, colors }) => {
                const customName = name !== '' ? colors.gray(`[${name}]`) : '';
                const customLabel = getColorizedMethod(label, (log as any)?.req?.method, colors) ?? labelColorized;
                return `${customName}[${customLabel}]`.trim();
            },
        },
    };
}

const middlewarePinoOptions: pino_pretty.PrettyOptions = {
    messageFormat: (log: any, messageKey, levelLabel, { colors }) => {
        const req = {
            method: log?.req?.method ?? '',
            url: log?.req?.url ?? '',
            headers: {
                origin: log?.req?.headers?.origin ?? '',
            },
            remoteAddress: log?.req?.remoteAddress ?? '',
        };

        const separator = (t: string) => colors.blueBright(t);
        const requestInfo = `${separator('Requested')} ${req.url}`;
        const clientInfo = `${colors.bold(req.headers.origin)} (${colors.gray(req.remoteAddress)})`;

        return colors.white(`${requestInfo} ${separator('from')} ${clientInfo}`);
    },
    // @ts-ignore
    customPrettifiers: {
        ...commonPinoOptions('API').customPrettifiers,
        level: (logLevel, key, log, { label, labelColorized, colors }) =>
            `${colors.gray('[API]')}[${getColorizedMethod(label, (log as any)?.req?.method ?? '', colors)}]`,
    },
};

const internalPinoOptions: pino_pretty.PrettyOptions = {};

const pretty_logger = (type: LoggerType, logging: boolean, name: string = '') => {
    if (logging) console.debug('Logger debug enabled');
    return pino(
        pino_pretty({
            hideObject: !logging,
            ...commonPinoOptions(name ?? ''),
            ...(type === 'middleware' ? middlewarePinoOptions : internalPinoOptions),
        }),
    );
};

// const logger = pretty_logger('internal', logging, 'API');
// const logger_middleware = pretty_logger('middleware', true, 'INTERNAL');

export default pretty_logger;
