import type { ProjectMessage } from "@/types/project";

export function ChatMessage({ message, userInitial }: { message: ProjectMessage; userInitial: string }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex items-center justify-end gap-3">
        <div className="max-w-[64%] rounded-[18px] rounded-br-md bg-[#ee6f47] px-5 py-3 text-sm font-bold leading-6 text-white shadow-[0_8px_18px_rgba(109,59,35,0.10)]">
          {message.content}
        </div>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ffc02a] text-sm font-black text-[#35170f]">
          {userInitial}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ffad00] text-white">
        <img src="/brand/progresa-butterfly.svg" alt="" className="h-5 w-5 object-contain" />
      </div>
      <div>
        <p className="mb-1.5 text-sm font-black text-[#5dbfb0]">Progresa</p>
        <div className="max-w-[580px] whitespace-pre-wrap rounded-[16px] rounded-tl-md border border-[#eee6dd] bg-white px-4 py-3 text-sm font-semibold leading-6 text-[#35170f] shadow-[0_8px_18px_rgba(54,32,20,0.05)]">
          {message.content}
        </div>
      </div>
    </div>
  );
}
