import { FC, useRef } from "react";
import toast from "react-hot-toast";
import DelayedWarningAlert from '@Component/common/DelayedWarningAlert';
import AppError from "@Class/Error";
import { Values, Strings } from "@Lib/constants";
import { ChatUserCredentials } from "@Types/common";
import { AuthEvent } from "@Types/auth";

interface LogInDialogProps {
  logIn: (user: ChatUserCredentials) => void;
  isPending: boolean;
  state: AuthEvent;
}

const getButtonText = (stateType: AuthEvent) => {
  switch (stateType) {
    case 'CHECKING_EXISTENCE':
      return "Checking user";
    case 'USER_LOGIN_PENDING':
      return "Logging in...";
    case 'USER_LOGIN_FAILED':
      return "User login failed!";
    case 'USER_LOGIN_SUCCESS':
      return "Logged In!";
    case 'USER_UNAUTHORIZED':
      return "Wrong credentials!";
    default:
      return "Let's go!";
  }
}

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
      throw new AppError('MISSING_VALUE', "Username or password missing!", {
        cb: () => { toast.error("Username or password missing!") }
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
        <p>Log In to start chatting!</p>
        <form className="flex flex-col gap-2">
          <section>
            <input
              required
              type="text"
              className="input validator w-full"
              title="Username"
              placeholder="Username"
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
              placeholder="Password"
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
