import { useEffect, useMemo, useState } from 'react';

interface CodeRunnerProps {
  defaultCode: string;
  runnerId: string;
}

export function CodeRunner({ defaultCode, runnerId }: CodeRunnerProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    // Reset instance state when switching to a different subtopic.
    setCode(defaultCode);
    setOutput([]);
    setError(null);
    setRunning(false);
  }, [defaultCode, runnerId]);

  const sandboxConsole = useMemo(() => {
    return {
      log: (...args: unknown[]) => {
        setOutput((prev) => [...prev, args.map(String).join(' ')]);
      },
      warn: (...args: unknown[]) => {
        setOutput((prev) => [...prev, `WARN: ${args.map(String).join(' ')}`]);
      },
      error: (...args: unknown[]) => {
        setOutput((prev) => [...prev, `ERROR: ${args.map(String).join(' ')}`]);
      },
    };
  }, []);

  const runCode = async () => {
    setRunning(true);
    setOutput([]);
    setError(null);

    try {
      // Execute in a scoped function with a sandboxed console.
      const runner = new Function(
        'console',
        '"use strict";\nreturn (async () => {\n' + code + '\n})();'
      );
      await runner(sandboxConsole);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="tryit-container">
      <div className="tryit-header">
        <span>Try It Yourself</span>
        <button type="button" className="tryit-run" onClick={runCode} disabled={running}>
          {running ? 'Running...' : 'Run'}
        </button>
      </div>

      <textarea
        className="tryit-editor"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        spellCheck={false}
      />

      <div className="tryit-output">
        {error && <div className="tryit-error">Error: {error}</div>}
        {!error && output.length === 0 && <div className="tryit-muted">Output will appear here.</div>}
        {output.map((line, index) => (
          <div key={`${line}-${index}`} className="tryit-line">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
