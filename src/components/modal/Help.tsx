import { useState, FC, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import Strings from '@Const/strings';
import Markdown from 'react-markdown';
// @ts-ignore
import helpMarkdown from "@App/assets/help.md"
import MarkdownComponents from "../common/MarkdownComponents";
import remarkGfm from "remark-gfm";

const markdownPlugins = [remarkGfm]

const Help: FC = () => {
    const [showHelp, setShowHelp] = useState(false);
    const [helpContent, setHelpContent] = useState("");

    useEffect(() => {
        fetch(helpMarkdown).then((resp) => resp.text()).then((text) => {
            setHelpContent(text)
        })
    }, [])


    return (
        <>
            <button
                className="btn btn-ghost fixed top-2.5 left-5 z-50 "
                onClick={() => setShowHelp(true)}
            >
                <FontAwesomeIcon icon={faQuestionCircle} /> {Strings.HelpModal.BTN_TRIGGER}
            </button>
            <dialog id="help_modal" className="modal overflow-hidden" open={showHelp}>
                <div className="modal-box max-w-11/12 max-h-3/4">
                    <h2 className="font-bold">{Strings.HelpModal.TITLE}</h2>

                    <Markdown components={MarkdownComponents} remarkPlugins={markdownPlugins}>{helpContent}</Markdown>

                    {/* Action Buttons */}
                    <div className="flex justify-between">
                        <div className="modal-action">
                            <button className="btn btn-error" onClick={() => setShowHelp(false)}>
                                {Strings.HelpModal.BTN_CLOSE}
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    );
};

export default Help;
