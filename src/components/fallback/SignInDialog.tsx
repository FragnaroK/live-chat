import { FC, useRef } from "react";
import toast from "react-hot-toast";
import ChatSkeleton from "@Component/common/ChatSkeleton";
import { DelayedWarningAlert } from '@Component/common/DelayedWarningAlert';
import Strings from "@Const/strings";
import { AuthEvent } from "@Const/user";
import AppError, { ErrorCode } from "@Class/Error";

interface SignInDialogProps {
  createUser: (username: string) => void;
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

const SignInDialog: FC<SignInDialogProps> = ({ createUser, isChecking, state }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const onConfirmation = () => {
    if (!inputRef.current || inputRef?.current?.value?.trim() === '') return;
    const username = inputRef.current.value;

    if (username.trim() === "") {
      throw new AppError(ErrorCode.MISSING_VALUE, Strings.LoginModal.MISSING_USERNAME, {
        cb: () => { toast.error(Strings.LoginModal.MISSING_USERNAME) }
      })
    }

    createUser(username);
  };

  return (
    <div className="relative overflow-hidden w-full">
      <div className="filter blur-sm backdrop-brightness-50 w-full">
        <ChatSkeleton />
      </div>
      <div className="z-20 absolute h-1/2 w-11/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <dialog id="signInModal" className="modal" open>
          <div className="modal-box">
            <h2>{Strings.LoginModal.TITLE}</h2>
            <div className="flex flex-col gap-4 p-4">
              <p>{Strings.LoginModal.INSTRUCTIONS}</p>

              <form>
                <input
                  required
                  type="input"
                  className="input validator w-full"
                  title="Username"
                  placeholder={Strings.LoginModal.INPUT_PLACEHOLDER}
                  ref={inputRef}
                  pattern="[A-Za-z][A-Za-z0-9]*"
                  minLength={3}
                  maxLength={30} />
                <p className="validator-hint">
                  Must be 3 to 30 characters
                  <br />containing only letters or numbers
                </p>
                {/* <input type="text" className="grow" title="Username" placeholder={Strings.LoginModal.INPUT_PLACEHOLDER} ref={inputRef} /> */}
              </form>

              {isChecking && <DelayedWarningAlert text={Strings.Warnings.SERVER_DELAY} />}

              <button className="btn" onClick={onConfirmation} disabled={isChecking}>
                {isChecking && <span className="loading loading-spinner"></span>}
                {isChecking ? getButtonText(state) : Strings.LoginModal.BUTTON}
              </button>
            </div>

          </div>
        </dialog>
      </div>
    </div>
  );
};

export default SignInDialog;
