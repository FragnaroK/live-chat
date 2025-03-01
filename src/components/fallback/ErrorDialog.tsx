//  TODO: Impl error dialog on cors and other request related errors

import AppError from "@App/classes/Error";
import { ExtendedCSSProperties } from "@App/types/common";
import { JSX } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ErrorDialogProps {
  error: AppError,
  resetErrorBoundary: () => void;
}

type ErrorDialogFallback = (fallbackProps: ErrorDialogProps) => JSX.Element;

export const ErrorDialog: ErrorDialogFallback = ({ error, resetErrorBoundary }) => {

  const remarkPlugins = [remarkGfm];

  return (
    <dialog id="error_fallback_modal" className="modal modal-bottom backdrop-blur-lg sm:modal-middle" open>
      <div className="modal-box relative border border-error">
        {/* Title */}
        <h2 style={{ "--underline-color": "oklch(var(--er))" } as ExtendedCSSProperties}>Ups! Something went wrong!</h2>

        {/* Content */}
        <div className="py-4">
          <Markdown remarkPlugins={remarkPlugins}>
            {error.message}
          </Markdown>
        </div>

        <div className="flex flex-col">
          {/* Error Code */}
          <small className="opacity-50">Code: {error.code}</small>
          {error.options?.status && <small className="opacity-50">Status: {error.options.status}</small>}
        </div>

        {/* Actions */}
        <div className="modal-action">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn" onClick={() => {
              resetErrorBoundary();
            }}>Close</button>
          </form>
        </div>
      </div>
    </dialog>
  )
}
