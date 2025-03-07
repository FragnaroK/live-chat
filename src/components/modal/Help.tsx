import { useState, FC, useEffect, useRef, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import Strings from '@Const/strings';
import Markdown from 'react-markdown';
import MarkdownComponents from "@Component/common/MarkdownComponents";
import remarkGfm from "remark-gfm";
import Button from "@Component/common/Button";

// @ts-ignore
import helpMarkdown from "@Asset/help.md"
import { DefaultProps } from "@App/types/common";

const markdownPlugins = [remarkGfm]

const Help: FC<DefaultProps> = ({ user }) => {
    const [helpContent, setHelpContent] = useState("");
    const modalRef = useRef<HTMLDialogElement>(null);


    useEffect(() => {
        fetch(helpMarkdown).then((resp) => resp.text()).then((text) => {
            setHelpContent(text)
        })
    }, [])


    return (
        <>
            <Button
                className="btn-circle fixed top-2.5 left-5 z-50"
                style={{ backgroundColor: user.color }}
                onClick={() => modalRef.current?.showModal()}
            >
                    <FontAwesomeIcon icon={faQuestionCircle} size="2x"/>
            </Button>
            <dialog id="help_modal" className="modal overflow-hidden" ref={modalRef}>
                <div className="modal-box max-w-11/12 max-h-3/4">
                    <h2 className="font-bold">{Strings.HelpModal.TITLE}</h2>

                    <Markdown components={MarkdownComponents} remarkPlugins={markdownPlugins}>{helpContent}</Markdown>

                    <div className="flex justify-between">
                        <div className="modal-action">
                            <form method="dialog">
                                <button className="btn btn-error">
                                    {Strings.HelpModal.BTN_CLOSE}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>
        </>
    );
};

export default Help;
