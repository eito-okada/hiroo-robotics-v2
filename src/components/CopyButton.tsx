import { useEffect, useState } from "react";

async function copyText(text: string) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    // Fallback for older browsers / non-HTTPS previews
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
}

interface CopyButtonProps {
    text: string;
    label?: string;
    className?: string;
}

export default function CopyButton({ text, label = "コピー", className }: CopyButtonProps) {
    const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

    useEffect(() => {
        if (state === "idle") return;
        const t = setTimeout(() => setState("idle"), 2000);
        return () => clearTimeout(t);
    }, [state]);

    return (
        <button
            type="button"
            className={className}
            onClick={() =>
                copyText(text).then(
                    () => setState("copied"),
                    () => setState("failed")
                )
            }
            aria-label={`${text} をコピー`}
        >
            <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                {state === "copied" ? (
                    <path d="M5 12l5 5L20 7" />
                ) : (
                    <>
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V5a2 2 0 0 1 2-2h8" />
                    </>
                )}
            </svg>
            <span aria-live="polite">
                {state === "copied" ? "コピーしました" : state === "failed" ? "コピーできませんでした" : label}
            </span>
        </button>
    );
}
