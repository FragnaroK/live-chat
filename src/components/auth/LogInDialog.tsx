import { FC, useRef } from "react";
import toast from "react-hot-toast";
import DelayedWarningAlert from '@Component/common/DelayedWarningAlert';
import Strings from "@Lib/constants/strings";
import AppError from "@Class/Error";
import Values from "@Lib/constants/values";
import { ChatUserCredentials } from "@Types/common";
import { AuthEvent } from "@Types/auth";
import Logger from "node-logger-web";

interface LogInDialogProps {
  logIn: (user: ChatUserCredentials) => void;
  isPending: boolean;
  state: AuthEvent;
}

const getButtonText = (stateType: AuthEvent) => {
  switch (stateType) {
    case 'CHECKING_EXISTENCE':
      return Strings.LoginModal.CHECKING_USER;
    case 'USER_LOGIN_PENDING':
      return Strings.LoginModal.LOGIN_IN_PROGRESS;
    case 'USER_LOGIN_FAILED':
      return Strings.LoginModal.LOGIN_FAILED;
    case 'USER_LOGIN_SUCCESS':
      return Strings.LoginModal.LOGIN_SUCCESS;
    case 'USER_UNAUTHORIZED':
      return Strings.AuthStateLabel.USER_UNAUTHORIZED;
    default:
      return Strings.LoginModal.BUTTON;
  }
}

const logger = new Logger("Component<LogInDialog>", import.meta.env.VITE_LOGGING === "true");

const LogInDialog: FC<LogInDialogProps> = ({ logIn, isPending, state }) => {
  const inputRef = {
    username: useRef<HTMLInputElement | null>(null),
    password: useRef<HTMLInputElement | null>(null)
  }

  const onConfirmation = () => {
    if (
      (!inputRef.username.current || !inputRef.username?.current?.value?.trim()) ||
      (!inputRef.password.current || !inputRef.password?.current?.value?.trim())
    ) return;

    const username = inputRef.username.current.value;
    const password = inputRef.password.current.value;

    if (username.trim() === "" || password.trim() === "") {
      throw new AppError('MISSING_VALUE', Strings.LoginModal.MISSING_USERNAME, {
        cb: () => { toast.error(Strings.LoginModal.MISSING_USERNAME) }
      })
    }

    logIn({
      username,
      password
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4 p-4">
        <p>{Strings.LoginModal.INSTRUCTIONS}</p>
        <form className="flex flex-col gap-2">
          <section>
            <input
              required
              type="text"
              className="input validator w-full"
              title="Username"
              placeholder={Strings.LoginModal.INPUT_PLACEHOLDER}
              ref={inputRef.username}
              pattern={Values.Username.PATTERN}
              minLength={Values.Username.MIN_LENGTH}
              maxLength={Values.Username.MAX_LENGTH}
              autoComplete="username"
            />

            <p className="validator-hint">{Values.Username.HINTS}</p>
          </section>
          <section>
            <input
              required
              type="password"
              className="input validator w-full"
              title="Password"
              placeholder={Strings.LoginModal.INPUT_PWD_PLACEHOLDER}
              ref={inputRef.password}
              minLength={Values.Password.MIN_LENGTH}
              autoComplete="current-password"
            />

            <p className="validator-hint">{Values.Password.HINTS}</p>
          </section>
        </form>

        {/* <DelayedWarningAlert text={Strings.Warnings.SERVER_DELAY}/> */}
        {isPending && <DelayedWarningAlert text={Strings.Warnings.SERVER_DELAY} />}

        <button className="btn" onClick={onConfirmation} disabled={isPending}>
          {isPending && <span className="loading loading-spinner"></span>}
          {getButtonText(state)}
        </button>
      </div>
    </>
  );
};

export default LogInDialog;
