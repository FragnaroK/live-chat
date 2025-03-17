import { forwardRef, useCallback, useEffect, useState } from "react";
import Logger from "node-logger-web";
import "@Style/components/common/SettingsDialog.css";
import { Strings } from '@Lib/constants';
import { ISettings } from "@Store/settings";

interface SettingsModalProps {
    settings: ISettings;
    onSave: (settings: ISettings) => void;
    onLogOut: (clear: boolean) => void;
}

const log = new Logger("Component<SettingsDialog>", import.meta.env.VITE_LOGGING === 'true');

export const SettingsDialog = forwardRef<HTMLDialogElement, SettingsModalProps>(({ settings, onSave, onLogOut }, ref) => {

    const [modifiedSettings, setModifiedSettings] = useState<ISettings>(settings);

    const handleSave = useCallback((key: keyof ISettings, newValue: string | boolean) => {
        const newSettings = { ...settings, [key]: { ...settings[key], value: newValue } };
        log.d("Saving new settings", newSettings);
        onSave(newSettings);
    }, [onSave, settings]);

    const handleLogOut = useCallback(() => {
        log.d("Logging out", settings);
        onLogOut(Boolean(settings.clearLocalData.value));
    }, [settings]);

    useEffect(() => {
        setModifiedSettings(settings);
    }, [settings]);

    return (
        <dialog id="settings_modal" className="modal" ref={ref}>
            <div className="modal-box">
                <h2 className="font-bold">{Strings.SettingsModal.TITLE}</h2>

                {/* Settings List */}
                <section className="w-full flex flex-col">
                    {Object.keys(modifiedSettings).map((key) => {
                        if (modifiedSettings[key].hide) return;

                        const { label, value } = modifiedSettings[key];

                        return typeof value === "string" ? (
                            <label className="input flex items-center gap-2" key={key}>
                                <span className="label">{label}</span>
                                <input
                                    type="text"
                                    className="grow"
                                    placeholder={Strings.Placeholder.SETTING_TEXT_INPUT}
                                    value={value}
                                    onChange={(e) => handleSave(key, e.target.value)}
                                />
                            </label>
                        ) : (
                            <label className="label cursor-pointer" key={key}>
                                <input
                                    type="checkbox"
                                    checked={value}
                                    className="checkbox checkbox-sm"
                                    onChange={(e) => handleSave(key, e.target.checked)}
                                />
                                <span className="label-text">{label}</span>
                            </label>
                        );
                    })}
                </section>

                {/* Action Buttons */}
                <div className="flex justify-between">
                    <div className="modal-action justify-start">
                        <button className="btn btn-ghost" onClick={handleLogOut}>
                            {Strings.SettingsModal.BTN_LOGOUT}
                        </button>
                    </div>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn btn-error">
                                {Strings.SettingsModal.BTN_CLOSE}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </dialog>
    );
});
