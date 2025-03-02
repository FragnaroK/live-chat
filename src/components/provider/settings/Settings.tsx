import { useState, FC } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import Logger from "node-logger-web";
import { ISettings } from "@Types/providers";
import { SettingsDialog } from "@Component/provider/settings/SettingsDialog";
import Strings from '@Const/strings';
import useSettingsStore from "@Hook/useSettingsStore";
import useUserStore from "@Hook/useUserStore";

const log = new Logger("Context<SettingsProvider>", import.meta.env.VITE_LOGGING === 'true');

const Settings: FC = () => {
    const store = useSettingsStore();
    const [showSettings, setShowSettings] = useState(false);

    const saveSettings = (newSettings: ISettings) => {
        log.d("Updating settings", newSettings)
        store.setSettings?.(newSettings)
    };

    const onLogOut = (clear: boolean) => {
        useUserStore.persist.clearStorage();

        if (clear) {
            useSettingsStore.persist.clearStorage();
        }

        window.location.reload();
    }

    return (
        <>
            <button
                className="btn btn-secondary fixed top-0 right-0 m-7 z-50 rotate-icn-on-hover"
                onClick={() => setShowSettings(true)}
            >
                <FontAwesomeIcon icon={faGear} /> {Strings.SettingsModal.BTN_TRIGGER}
            </button>
            <SettingsDialog
                show={showSettings}
                settings={store.settings}
                onClose={() => setShowSettings(false)}
                onSave={saveSettings}
                onLogOut={onLogOut}
            />
        </>
    );
};

export default Settings;
