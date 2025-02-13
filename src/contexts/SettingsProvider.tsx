import React, { createContext, ReactNode, useEffect, useMemo, useReducer, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import Logger from "node-logger-web";
import storage from "@Const/localStorage";
import defaultSettings, { SettingActionType } from "@Const/settings";
import { ISettings, SettingsAction, SettingsContextProps } from "@Types/providers";
import LocalStorageManager from "@Service/LocalStorageManager";
import { SettingsDialog } from "@Component/providers/SettingsDialog";
import Strings from '@Const/strings';

const SettingsContext = createContext<SettingsContextProps | undefined>(undefined);
const log = new Logger("Context<SettingsProvider>", import.meta.env.VITE_LOGGING === 'true');

const settingsReducer = (state: ISettings, action: SettingsAction): ISettings => {
  if (action.type === SettingActionType.UPDATE_SETTING) {
    log.d('Updating: ', action.key, ' to ', action.value)
    return { ...state, [action.key]: { ...state[action.key], value: action.value } };
  }

  if ([SettingActionType.LOAD_SETTINGS, SettingActionType.UPDATE_ALL].includes(action.type)) {
    log.d('Updating settings: ', action.settings)
    return { ...state, ...action.settings };
  }

  return state;
};

const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const localStorageManager = useMemo(() => new LocalStorageManager(storage.settings), []);

  const [settings, dispatch] = useReducer(settingsReducer, defaultSettings);
  const [showSettings, setShowSettings] = useState(false);

  const value = useMemo(() => ({ settings }), [settings]);

  const saveSettings = (newSettings: ISettings) => {
    dispatch({ type: SettingActionType.UPDATE_ALL, settings: newSettings });
    localStorageManager.setItem(newSettings);
  };

  useEffect(() => {
    const storedSettings = localStorageManager.getItem<ISettings>() || defaultSettings;
    log.d("Loading settings", storedSettings);
    dispatch({ type: SettingActionType.LOAD_SETTINGS, settings: storedSettings });
  }, []);

  return (
    <SettingsContext.Provider value={value}>
      <button className="btn btn-secondary fixed top-0 right-0 m-7 z-50 rotate-icn-on-hover" onClick={() => setShowSettings(true)}>
        <FontAwesomeIcon icon={faGear} /> {Strings.SettingsModal.BTN_TRIGGER}
      </button>
      {children}
      <SettingsDialog
        show={showSettings}
        settings={settings}
        onClose={() => setShowSettings(false)}
        onSave={saveSettings}
      />
    </SettingsContext.Provider>
  );
};

export { SettingsProvider, SettingsContext };
