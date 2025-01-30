import { FC, useRef } from "react";
import toast from "react-hot-toast";
import ChatSkeleton from "./ChatSkeleton";

interface SignInDialogProps {
  createUser: (username: string) => void;
  isChecking: boolean;
}

const SignInDialog: FC<SignInDialogProps> = ({ createUser, isChecking }) => {
  const inputRef = useRef<HTMLInputElement>(null!);

  const onConfirmation = () => {
    const username = inputRef.current.value;
    if (username === "") return toast.error("Username field is empty");
    createUser(username);
  };

  return (
    <div className="relative overflow-hidden">
      <ChatSkeleton />
      <div className="z-20 absolute size-1/2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <dialog id="signInModal" className="modal" open>
          <div className="modal-box">
            <h2>Hey there!</h2>
            <div className="flex flex-col gap-4 p-4">
              <p>Set your username to start chatting!</p>
              <label className="input flex items-center gap-2">
                <span className="fa-regular fa-user" />
                <input type="text" className="grow" placeholder="Username" ref={inputRef} />
              </label>
            </div>
            <div className="modal-action">
              <form method="dialog">
                <button className="btn" onClick={onConfirmation} disabled={isChecking}>
                  {isChecking ? "Creating..." : "Let's go!"}
                </button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
};

export default SignInDialog;
