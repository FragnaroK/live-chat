import classNames from "classnames";
import "@Style/App.css";
import ChatRoom from "@App/components/features/chat/Room";
import useSettingsStore from "@App/stores/settings";
import useKeyboard from "./hooks/useKeyboard";
import { Toaster } from "react-hot-toast";
import { Const } from "./lib/constants";
import { useState } from "react";
import useInterval from "./hooks/useInterval";
import { ApiClient } from "./lib/api";
import Loader from "./components/common/Loader";

function App() {
  const {
    settings: { disableAnimations },
  } = useSettingsStore();
  const { isVirtualKeyboardClosed } = useKeyboard();

  const api = new ApiClient();
  const [isServerUp, setIsServerUp] = useState(false);
  const [healthCheckCount, setHealthCheckCount] = useState<number>(0);
  useInterval(
    (intervalId) => {
      if (isServerUp) {
        clearInterval(intervalId);
        return;
      }

      setHealthCheckCount(healthCheckCount + 1);

      api
        .health()
        .then((resp) => {
          setIsServerUp(resp.status === "Noice!");
        })
        .catch(() => {
          setIsServerUp(false);
        });
    },
    10000,
    5,
  );

  return isServerUp ? (
    <article
      className={classNames("size-full bg-base-300 overflow-hidden", {
        disableAnimations: disableAnimations.value,
        "keyboard-open": !isVirtualKeyboardClosed,
      })}
      id="App"
    >
      <ChatRoom />
      <Toaster
        toastOptions={Const.toast.options}
        containerStyle={Const.toast.containerStyle}
      />
    </article>
  ) : (
    <div className="h-full w-[90%] m-auto flex flex-col justify-center items-center gap-[50px]">
      <p className="text-center">The server is waking up after a period of inactivity.<br />Please wait while it comes back online.</p>
      <Loader
        label={`Connecting to server ${healthCheckCount < 1 ? '' : `(attempt ${healthCheckCount}/5)`}`}
        warning="The server is currently unavailable. Please try again later."
        warningDelay={50000}
        absolute={false}
        className="flex flex-col justify-center items-center gap-[20px] text-center"
      ></Loader>
    </div>
  );
}

export default App;
