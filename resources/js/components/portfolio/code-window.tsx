import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';

interface CodeWindowProps {
    name: string;
    role: string;
    stack: string[];
    available: boolean;
}

export function CodeWindow({ name, role, stack, available }: CodeWindowProps) {
    const [copied, setCopied] = useState(false);

    const snippet = `const developer = {
  name: "${name}",
  role: "${role}",
  stack: [${stack
      .slice(0, 4)
      .map((item) => `"${item}"`)
      .join(', ')}],
  available: ${available},
};

export default developer;`;

    const copySnippet = async () => {
        try {
            await navigator.clipboard.writeText(snippet);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard access can be blocked; the snippet stays readable.
        }
    };

    const Line = ({
        n,
        children,
    }: {
        n: string;
        children: React.ReactNode;
    }) => (
        <div className="grid grid-cols-[2.25rem_1fr] gap-1">
            <span className="text-right text-pf-faint select-none">{n}</span>
            <span className="break-words whitespace-pre-wrap">{children}</span>
        </div>
    );

    return (
        <div className="relative">
            {/* Decorative frame behind the window */}
            <div
                className="absolute -inset-3 border border-primary/20"
                aria-hidden="true"
            />
            <div
                className="absolute -top-3 -right-3 size-6 border-t-2 border-r-2 border-primary"
                aria-hidden="true"
            />
            <div
                className="absolute -bottom-3 -left-3 size-6 border-b-2 border-l-2 border-primary"
                aria-hidden="true"
            />

            <div className="relative border border-border bg-card shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)]">
                {/* Window chrome */}
                <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-3">
                    <div className="flex gap-1.5" aria-hidden="true">
                        <span className="size-2.5 bg-primary/60" />
                        <span className="size-2.5 bg-primary/30" />
                        <span className="size-2.5 bg-primary/15" />
                    </div>
                    <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[11px] text-pf-muted">
                        <Terminal className="size-3.5 shrink-0 text-pf-accent" />
                        <span className="truncate">developer.ts</span>
                    </div>
                    <button
                        type="button"
                        onClick={copySnippet}
                        className="rounded-sm p-1.5 text-pf-faint transition-colors hover:bg-primary/10 hover:text-pf-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        aria-label={
                            copied ? 'Copied snippet' : 'Copy code snippet'
                        }
                    >
                        {copied ? (
                            <Check className="size-3.5" />
                        ) : (
                            <Copy className="size-3.5" />
                        )}
                    </button>
                </div>

                {/* Code */}
                <div className="overflow-x-auto px-4 py-6 font-mono text-[11px] leading-7 sm:px-6 sm:text-xs">
                    <Line n="01">
                        <span className="text-pf-accent">const</span>{' '}
                        <span className="text-foreground/90">developer</span>{' '}
                        <span className="text-pf-faint">=</span>{' '}
                        <span className="text-pf-muted">{'{'}</span>
                    </Line>
                    <Line n="02">
                        {'  '}
                        <span className="text-pf-accent">name</span>
                        <span className="text-pf-faint">: </span>
                        <span className="text-foreground/85">
                            &quot;{name}&quot;
                        </span>
                        <span className="text-pf-faint">,</span>
                    </Line>
                    <Line n="03">
                        {'  '}
                        <span className="text-pf-accent">role</span>
                        <span className="text-pf-faint">: </span>
                        <span className="text-foreground/85">
                            &quot;{role}&quot;
                        </span>
                        <span className="text-pf-faint">,</span>
                    </Line>
                    <Line n="04">
                        {'  '}
                        <span className="text-pf-accent">stack</span>
                        <span className="text-pf-faint">: [</span>
                        <span className="text-foreground/85">
                            {stack.slice(0, 3).map((item, index) => (
                                <span key={item}>
                                    &quot;{item}&quot;
                                    {index < Math.min(stack.length, 3) - 1 &&
                                        ', '}
                                </span>
                            ))}
                        </span>
                        <span className="text-pf-faint">],</span>
                    </Line>
                    <Line n="05">
                        {'  '}
                        <span className="text-pf-accent">available</span>
                        <span className="text-pf-faint">: </span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                            {String(available)}
                        </span>
                        <span className="text-pf-faint">,</span>
                    </Line>
                    <Line n="06">
                        <span className="text-pf-muted">{'};'}</span>
                    </Line>
                    <Line n="07"> </Line>
                    <Line n="08">
                        <span className="text-pf-accent">export default</span>{' '}
                        <span className="text-foreground/90">developer</span>
                        <span className="text-pf-faint">;</span>
                    </Line>
                </div>

                {/* Status bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/20 px-4 py-2.5 font-mono text-[10px] tracking-widest text-pf-faint uppercase sm:px-6">
                    <span className="flex items-center gap-2">
                        <span className="size-1.5 bg-emerald-500" />
                        {available ? 'Ready for work' : 'Currently booked'}
                    </span>
                    <span>utf-8 · typescript</span>
                </div>
            </div>
        </div>
    );
}
