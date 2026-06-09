'use client';

import Editor, { OnChange } from '@monaco-editor/react';

interface MonacoEditorProps {
  value: string;
  onChange: OnChange;
  language?: string;
}

export function MonacoEditor({ value, onChange, language = 'markdown' }: MonacoEditorProps) {
  return (
    <div className="h-full w-full border rounded-md overflow-hidden">
      <Editor
        height="100%"
        defaultLanguage={language}
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          wordWrap: 'on',
          lineNumbers: 'off',
          fontFamily: 'JetBrains Mono',
          fontSize: 14,
          scrollBeyondLastLine: false,
          padding: { top: 20, bottom: 20 },
          automaticLayout: true,
        }}
      />
    </div>
  );
}
