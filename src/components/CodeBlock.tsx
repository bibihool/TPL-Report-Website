interface CodeBlockProps {
  filename: string;
  language?: string;
  code: string;
}

export default function CodeBlock({ filename, language = "TypeScript", code }: CodeBlockProps) {
  return (
    <div className="code-wrapper">
      <div className="code-header">
        <span>{filename}</span>
        <span>{language}</span>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
