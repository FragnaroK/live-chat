import { JSX } from "react";
import AppError from "@Class/Error";
import { ExtendedCSSProperties } from "@Types/common";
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
    <dialog id="error_fallback_modal" className="modal" open>
      <div className="modal-box relative border border-error">
        <h2 style={{ "--underline-color": "oklch(var(--er))" } as ExtendedCSSProperties}>
          Ups! Something went wrong!
        </h2>

        <div className="py-4">
          <Markdown remarkPlugins={remarkPlugins}>
            {error.message}
          </Markdown>
        </div>

        <div className="flex flex-col">
          <small className="opacity-50">Code: {error.code}</small>
          {error.options?.status && <small className="opacity-50">Status: {error.options.status}</small>}
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn" onClick={() => {
              resetErrorBoundary();
            }}>Close</button>
          </form>
        </div>
      </div>
    </dialog>
  )
}
