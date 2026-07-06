"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import { Send } from "lucide-react";

export function ChatInput({
  disabled,
  onSend,
  prompt
}: {
  disabled?: boolean;
  onSend: (message: string) => Promise<void>;
  prompt?: string;
}) {
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    const value = message.trim();
    if (!value || disabled) return;
    setMessage("");
    await onSend(value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <form onSubmit={submit} className="border-t border-[#eee6dd] bg-white px-4 py-3">
      <div className="mx-auto max-w-[900px]">
        {prompt && (
          <p className="mb-2 flex items-center gap-2 text-sm font-black text-[#8c7972]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffc02a]" />
            {prompt}
          </p>
        )}
        <div className="flex items-center gap-3">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Escribe tu respuesta..."
            rows={1}
            className="min-h-[46px] min-w-0 flex-1 resize-none rounded-[18px] border-2 border-[#e6d9ca] bg-[#fffdf5] px-5 py-2.5 text-base font-semibold text-[#35170f] outline-none placeholder:text-[#ad9d96] focus:border-[#ffad00]"
          />
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[16px] bg-[#e9e5e2] text-[#9b8982] transition hover:bg-[#ffad00] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Enviar"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="mt-2 text-center text-xs font-semibold text-[#c2b6b1]">Enter para enviar · Shift+Enter para nueva línea</p>
      </div>
    </form>
  );
}
