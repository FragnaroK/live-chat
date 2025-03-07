import { Components } from "react-markdown";
import With from "./With";


const MarkdownComponents: Components = {

    p: ({ children }) => <p className="mb-2" >{children}</p>,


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
        <div className="overflow-x-auto rounded-md border border-base-content/5 bg-base-300 my-5">
            <table className="table">{children}</table>
        </div>
    ),

    img: ({ ...props }) => <img
        className="my-[15px] mx-[5px] max-h-[250px] object-contain rounded"
        {...props} />,

    a: ({ children, href, ...props }) => (
        <With tag={{ name: 'span' }} onlyIf={href !== children} className="lg:tooltip" data-tip={!href?.trim() ? "Invalid or empty url provided" : href}>
            <a className="pointer-events-auto" target="_blank" href={!href?.trim() ? "null" : href} onClick={(e) => { if (!href?.trim()) e.preventDefault() }} {...props}>
                {children}
                {
                    String(children).includes("@") ?
                        <i className='fa fa-envelope pl-1.5' /> :
                        <i className='fa fa-external-link pl-1.5' />
                }
            </a>
        </With>
    )
};


export default MarkdownComponents;