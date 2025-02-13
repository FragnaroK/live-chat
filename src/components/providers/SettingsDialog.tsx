import { FC, useCallback, useEffect, useState } from "react";
import Logger from "node-logger-web";
import { ISettings } from "@Types/providers";
import "@Style/common/SettingsDialog.css";
import storage from "@Const/localStorage";
import Strings from '@Const/strings';

interface SettingsModalProps {
    show: boolean;
    settings: ISettings;
    onClose: () => void;
    onSave: (newSettings: ISettings) => void;
}

const log = new Logger("Component<SettingsDialog>", import.meta.env.VITE_LOGGING === 'true');

export const SettingsDialog: FC<SettingsModalProps> = ({ show = false, settings, onClose, onSave }) => {

    // Local state for modifying settings
    const [modifiedSettings, setModifiedSettings] = useState<ISettings>(settings);

    const handleClose = () => {
        log.d('Settings closed')
        onClose();
    }

    // Handle input changes
    const handleChange = (key: keyof ISettings, newValue: string | boolean) => {
        setModifiedSettings((prev) => ({
            ...prev,
            [key]: { ...prev[key], value: newValue },
        }));
    };

    // Handle Save button click
    const handleSave = useCallback(() => {
        log.d("Saving new settings", modifiedSettings);
        onSave(modifiedSettings);
        handleClose();
    }, [modifiedSettings, onSave]);

    const handleLogOut = useCallback(() => {
        log.d("Saving new settings", modifiedSettings);
        localStorage.removeItem(storage.chat);

        if (modifiedSettings.clearLocalData.value) {
            localStorage.removeItem(storage.settings);
        }
        
        window.location.reload();

    }, [modifiedSettings]);

    useEffect(() => {
        setModifiedSettings(settings);
    }, [settings])

    return (
        <dialog id="settings_modal" className="modal backdrop-brightness-50 overflow-hidden" open={show}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">{Strings.SettingsModal.TITLE}</h3>

                {/* Settings List */}
                <section className="w-full">
                    {Object.keys(modifiedSettings).map((key) => {
                        const { label, value } = modifiedSettings[key];

                        return typeof value === "string" ? (
                            <label className="input input-bordered flex items-center gap-2" key={key}>
                                {label}
                                <input
                                    type="text"
                                    className="grow"
                                    placeholder={Strings.Placeholder.SETTING_TEXT_INPUT}
                                    value={value}
                                    onChange={(e) => handleChange(key, e.target.value)}
                                />
                            </label>
                        ) : (
                            <label className="label cursor-pointer" key={key}>
                                <span className="label-text">{label}</span>
                                <input
                                    type="checkbox"
                                    checked={value}
                                    className="checkbox checkbox-sm"
                                    onChange={(e) => handleChange(key, e.target.checked)}
                                />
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
                        <button className="btn btn-error" onClick={handleClose}>
                            {Strings.SettingsModal.BTN_CLOSE}
                        </button>
                        <button className="btn btn-success" onClick={handleSave}>
                            {Strings.SettingsModal.BTN_SAVE}
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    );
};
