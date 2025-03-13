import { FC, useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import ChatSkeleton from "@Component/common/ChatSkeleton";
import DelayedWarningAlert from '@Component/common/DelayedWarningAlert';
import Strings from "@Const/strings";
import { AuthEvent } from "@Const/user";
import AppError, { ErrorCode } from "@Class/Error";
import Values from "@Const/values";
import { ChatUserCredentials } from "@App/types/common";
import ChatApi from "@App/classes/ChatApi";
import { Loader } from "../common/Loader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCross, faXmark } from "@fortawesome/free-solid-svg-icons";

interface SignInDialogProps {
  createUser: (user: ChatUserCredentials) => void;
  isChecking: boolean;
  state: AuthEvent;
}

const getButtonText = (stateType: AuthEvent) => {
  switch (stateType) {
    case AuthEvent.CHECKING_EXISTENCE:
      return Strings.LoginModal.CHECKING_USER;
    case AuthEvent.USER_CREATION_PENDING:
      return Strings.LoginModal.CREATE_IN_PROGRESS;
    case AuthEvent.USER_CREATION_FAILED:
      return Strings.LoginModal.CREATE_FAILURE;
    case AuthEvent.USER_CREATION_SUCCESS:
      return Strings.LoginModal.CREATE_SUCCESS;
    default:
      return Strings.LoginModal.BUTTON;
  }
}

const chatApi = new ChatApi();
type UsernameCheckerState = boolean | 'unchecked' | 'checking';

const SignInDialog: FC<SignInDialogProps> = ({ createUser, isChecking, state }) => {
  const [isCheckingUsername, setIsCheckingUsername] = useState<UsernameCheckerState>('unchecked');
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const inputUsernameRef = useRef<HTMLInputElement | null>(null);
  const inputPasswordRef = useRef<HTMLInputElement | null>(null);


  const onUsernameChange: React.ChangeEventHandler<HTMLInputElement> = useCallback(async (e) => {
    if (!ChatApi.isValidUsername(e.target.value, Values.Username.MIN_LENGTH, Values.Username.MAX_LENGTH)) {
      setIsCheckingUsername('unchecked');
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      return;
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    if (isCheckingUsername !== 'checking') setIsCheckingUsername('checking');

    debounceTimeout.current = setTimeout(async () => {
      const username = e.target.value;
      if (!username.trim()) {
        setIsCheckingUsername('unchecked');
        return;
      }

      try {
        const exists = await chatApi.usernameExists(username);
        setIsCheckingUsername(exists);
      } catch (error) {
        setIsCheckingUsername('unchecked');
        toast.error(Strings.Errors.SERVER_ERROR);
      }
    }, 2000);
  }, [isCheckingUsername]);

  const onConfirmation = () => {
    if (
      (!inputUsernameRef.current || !inputUsernameRef?.current?.value?.trim()) ||
      (!inputPasswordRef.current || !inputPasswordRef?.current?.value?.trim())
    ) return;

    const username = inputUsernameRef.current.value;
    const password = inputPasswordRef.current.value;

    if (username.trim() === "" || password.trim() === "") {
      throw new AppError(ErrorCode.MISSING_VALUE, Strings.LoginModal.MISSING_USERNAME, {
        cb: () => { toast.error(Strings.LoginModal.MISSING_USERNAME) }
      })
    }

    createUser({
      username,
      password
    });
  };


  return (
    <div className="relative overflow-hidden w-full">
      <ChatSkeleton />
      <div className="z-20 absolute size-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <dialog id="signInModal" className="modal" open>
          <div className="modal-box">
            <h2>{Strings.LoginModal.TITLE}</h2>
            <div className="flex flex-col gap-4 p-4">
              <p>{Strings.LoginModal.INSTRUCTIONS}</p>
              <section className="flex w-full">
                {isCheckingUsername === 'checking' && <Loader label="Checking username" absolute={false} className="flex justify-center align-middle items-center" />}
                {typeof isCheckingUsername === 'boolean' ? <p><FontAwesomeIcon className="pr-2" icon={!isCheckingUsername ? faCheck : faXmark} /> {!isCheckingUsername ? 'Username available' : 'Username already exists'}</p> : null}
              </section>
              <form>
                <input
                  required
                  type="input"
                  className="input validator w-full"
                  title="Username"
                  placeholder={Strings.LoginModal.INPUT_PLACEHOLDER}
                  ref={inputUsernameRef}
                  pattern={Values.Username.PATTERN}
                  minLength={Values.Username.MIN_LENGTH}
                  maxLength={Values.Username.MAX_LENGTH}
                  onChange={onUsernameChange}
                />

                <p className="validator-hint">{Values.Username.HINTS}</p>
              </form>
              <form>
                <input
                  required
                  type="password"
                  className="input validator w-full"
                  title="Password"
                  placeholder={Strings.LoginModal.INPUT_PWD_PLACEHOLDER}
                  ref={inputPasswordRef}
                  minLength={Values.Password.MIN_LENGTH} 
                  autoComplete="new-password"
                  />

                <p className="validator-hint">{Values.Password.HINTS}</p>
              </form>

              {/* <DelayedWarningAlert text={Strings.Warnings.SERVER_DELAY}/> */}
              {isChecking && <DelayedWarningAlert text={Strings.Warnings.SERVER_DELAY} />}

              <button className="btn" onClick={onConfirmation} disabled={isChecking}>
                {isChecking && <span className="loading loading-spinner"></span>}
                {getButtonText(state)}
              </button>
            </div>

          </div>
        </dialog>
      </div>
    </div>
  );
};

export default SignInDialog;
