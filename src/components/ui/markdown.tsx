// import { useEffect, useState } from 'react';
// import ReactMarkdown from 'react-markdown';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

// interface MarkdownProps {
//     content: string;
// }

// export function Markdown({ content }: MarkdownProps) {
//     const [mounted, setMounted] = useState(false);

//     useEffect(() => {
//         setMounted(true);
//     }, []);

//     if (!mounted) {
//         return (
//             <div className="animate-pulse bg-gray-100 h-64 rounded-md"></div>
//         );
//     }

//     return (
//         <div className="markdown-content prose prose-gray max-w-none">
//             <ReactMarkdown
//                 components={{
//                     code({ node, inline, className, children, ...props }) {
//                         const match = /language-(\w+)/.exec(className || '');
//                         return !inline && match ? (
//                             <SyntaxHighlighter
//                                 style={vscDarkPlus}
//                                 language={match[1]}
//                                 PreTag="div"
//                                 {...props}
//                             >
//                                 {String(children).replace(/\n$/, '')}
//                             </SyntaxHighlighter>
//                         ) : (
//                             <code className={className} {...props}>
//                                 {children}
//                             </code>
//                         );
//                     },
//                     // Add styling for other markdown elements
//                     h1: ({ node, ...props }) => (
//                         <h1 className="text-2xl font-bold my-4" {...props} />
//                     ),
//                     h2: ({ node, ...props }) => (
//                         <h2 className="text-xl font-bold my-3" {...props} />
//                     ),
//                     h3: ({ node, ...props }) => (
//                         <h3 className="text-lg font-bold my-2" {...props} />
//                     ),
//                     p: ({ node, ...props }) => (
//                         <p className="my-2" {...props} />
//                     ),
//                     ul: ({ node, ...props }) => (
//                         <ul className="list-disc pl-6 my-2" {...props} />
//                     ),
//                     ol: ({ node, ...props }) => (
//                         <ol className="list-decimal pl-6 my-2" {...props} />
//                     ),
//                     li: ({ node, ...props }) => (
//                         <li className="my-1" {...props} />
//                     ),
//                     a: ({ node, ...props }) => (
//                         <a
//                             className="text-blue-600 hover:underline"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             {...props}
//                         />
//                     ),
//                     blockquote: ({ node, ...props }) => (
//                         <blockquote
//                             className="border-l-4 border-gray-200 pl-4 italic my-2"
//                             {...props}
//                         />
//                     ),
//                     table: ({ node, ...props }) => (
//                         <div className="overflow-x-auto my-4">
//                             <table
//                                 className="min-w-full divide-y divide-gray-200"
//                                 {...props}
//                             />
//                         </div>
//                     ),
//                     thead: ({ node, ...props }) => (
//                         <thead className="bg-gray-50" {...props} />
//                     ),
//                     tbody: ({ node, ...props }) => (
//                         <tbody
//                             className="divide-y divide-gray-200"
//                             {...props}
//                         />
//                     ),
//                     tr: ({ node, ...props }) => <tr {...props} />,
//                     th: ({ node, ...props }) => (
//                         <th
//                             className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                             {...props}
//                         />
//                     ),
//                     td: ({ node, ...props }) => (
//                         <td
//                             className="px-6 py-4 whitespace-nowrap"
//                             {...props}
//                         />
//                     ),
//                 }}
//             >
//                 {content}
//             </ReactMarkdown>
//         </div>
//     );
// }
