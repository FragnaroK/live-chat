import { Components } from "react-markdown";


const MarkdownComponents: Components = {

    p: ({ children }) => <p className="mb-2" >{children}</p>,

    ul: ({ children }) => <ul className="list-disc ml-6 mb-4" >{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal ml-6 mb-4" >{children}</ol>,
    li: ({ children }) => <li className="mb-1" >{children}</li>,

    blockquote: ({ children }) => (
        <blockquote className="border-l-4 pl-4 italic my-4" >
            {children}
        </blockquote>
    ),

    hr: () => <hr className="my-6 border-t " />,

    pre: ({ children }) => (
        <pre className="bg-base-300 p-4 rounded overflow-auto my-4" >{children}</pre>
    ),
    code: ({ children }) => (<code className="font-mono inline-block max-w-full break-words break-all" >{children}</code>),


    table: ({ children }) => (
        <div className="overflow-x-auto rounded-md border border-base-content/5 bg-base-300">
            <table className="table">{children}</table>
        </div>
    ),

    img: ({ ...props }) => <img
        className="my-[15px] mx-[5px] max-h-[250px] object-contain rounded"
        {...props} />,
};


export default MarkdownComponents;