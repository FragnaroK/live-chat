import { FC, useCallback, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import classNames from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { ChatUserCredentials } from "@Types/common";
import { Strings, Values } from "@Lib/constants";
import { AuthEvent } from "@Types/auth";
import AppError from "@Class/Error";
import { Loader, DelayedWarningAlert } from "@Component/common";
import { UserService } from "@App/lib/api";

interface SignInDialogProps {
  signIn: (user: ChatUserCredentials) => void;
  isPending: boolean;
  state: AuthEvent;
}

const getButtonText = (stateType: AuthEvent) => {
  switch (stateType) {
    case 'CHECKING_EXISTENCE':
      return "Checking user";
    case 'USER_CREATION_PENDING':
      return "Creating user";
    case 'USER_CREATION_FAILED':
      return "User creation failed!";
    case 'USER_CREATION_SUCCESS':
      return "User created!";
    default:
      return "Let's go!";
  }
}

type UsernameCheckerState = boolean | 'unchecked' | 'checking';

const SignInDialog: FC<SignInDialogProps> = ({ signIn, isPending, state }) => {
  const userService = useMemo(() => new UserService(), []);
  const [usernameExist, setUsernameExist] = useState<UsernameCheckerState>('unchecked');
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const inputRef = {
    username: useRef<HTMLInputElement | null>(null),
    password: useRef<HTMLInputElement | null>(null)
  }


  const onUsernameChange: React.ChangeEventHandler<HTMLInputElement> = useCallback(async (e) => {
    if (!userService.isValidUsername(e.target.value, Values.Username.MIN_LENGTH, Values.Username.MAX_LENGTH)) {
      setUsernameExist('unchecked');
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      return;
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    if (usernameExist !== 'checking') setUsernameExist('checking');

    debounceTimeout.current = setTimeout(async () => {
      const username = e.target.value;
      if (!username.trim()) {
        setUsernameExist('unchecked');
        return;
      }

      try {
        const exists = await userService.usernameExists(username);
        setUsernameExist(exists);
      } catch (error) {
        setUsernameExist('unchecked');
        toast.error(Strings.Errors.SERVER_ERROR);
      }
    }, 2000);
  }, [usernameExist]);

  const onConfirmation = () => {
    if (
      (!inputRef.username.current || !inputRef.username?.current?.value?.trim()) ||
      (!inputRef.password.current || !inputRef.password?.current?.value?.trim())
    ) return;

    const username = inputRef.username.current.value;
    const password = inputRef.password.current.value;

    if (username.trim() === "" || password.trim() === "") {
      throw new AppError('MISSING_VALUE', 'Username or password missing', {
        cb: () => { toast.error('Username or password missing') }
      })
    }

    signIn({
      username,
      password
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4 p-4">
        <p>Create an account to start chatting!</p>
        <section className={classNames("flex w-full", { hidden: usernameExist === 'unchecked', 'text-error': usernameExist === true, 'text-success': !usernameExist })}>
          {usernameExist === 'checking' && <Loader label="Checking username" absolute={false} className="flex justify-center align-middle items-center" />}
          {typeof usernameExist === 'boolean' ? <p><FontAwesomeIcon className="pr-2" icon={usernameExist ? faXmark : faCheck} /> {!usernameExist ? 'Username available' : 'Username already exists'}</p> : null}
        </section>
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
              onChange={onUsernameChange}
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
              autoComplete="new-password"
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

export default SignInDialog;
