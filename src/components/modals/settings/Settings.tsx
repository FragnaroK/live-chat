import { FC, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import Logger from "node-logger-web";
import { Strings } from '@Lib/constants';
import useSettingsStore, { ISettings } from "@Store/settings";
import useUserStore from "@Store/user";
import { Button } from '@Component/common';
import { DefaultProps } from "@Types/common";
import { SettingsDialog } from "./SettingsDialog";

const log = new Logger("Context<SettingsProvider>", import.meta.env.VITE_LOGGING === 'true');

const Settings: FC<DefaultProps> = ({ user }) => {
    const store = useSettingsStore();
    const modalRef = useRef<HTMLDialogElement>(null!)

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
            <Button
                className="fixed top-2.5 right-5 z-50 rotate-icn-on-hover"
                style={{ backgroundColor: user.color }}
                onClick={() => modalRef.current?.showModal()}
            >
                <FontAwesomeIcon icon={faGear} /> {Strings.SettingsModal.BTN_TRIGGER}
            </Button>
            <SettingsDialog
                ref={modalRef}
                settings={store.settings}
                onSave={saveSettings}
                onLogOut={onLogOut}
            />
        </>
    );
};

export default Settings;
