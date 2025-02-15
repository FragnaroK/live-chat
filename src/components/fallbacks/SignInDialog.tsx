import { FC, useRef } from "react";
import toast from "react-hot-toast";
import ChatSkeleton from "@Component/common/ChatSkeleton";
import { DelayedWarningAlert } from '@Component/common/DelayedWarningAlert';
import Strings from "@Const/strings";
import { UserActionType } from "@Const/user";
import AppError, { ErrorCode } from "@App/classes/Error";

interface SignInDialogProps {
  createUser: (username: string) => void;
  isChecking: boolean;
  state: UserActionType;
}

const getButtonText = (stateType: UserActionType) => {
  switch (stateType) {
    case UserActionType.CHECKING_EXISTENCE:
      return Strings.LoginModal.CHECKING_USER;
    case UserActionType.USER_CREATION_PENDING:
      return Strings.LoginModal.CREATE_IN_PROGRESS;
    case UserActionType.USER_CREATION_FAILED:
      return Strings.LoginModal.CREATE_FAILURE;
    case UserActionType.USER_CREATION_SUCCESS:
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

              <label className="input flex items-center gap-2">
                <span className="fa-regular fa-user" />
                <input type="text" className="grow" title="Username" placeholder={Strings.LoginModal.INPUT_PLACEHOLDER} ref={inputRef} />
              </label>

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
