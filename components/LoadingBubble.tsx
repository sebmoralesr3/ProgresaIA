export function LoadingBubble() {
  return (
    <div className="flex gap-2 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
      <span className="h-2 w-2 animate-bounce rounded-full bg-teal" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-teal [animation-delay:120ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-teal [animation-delay:240ms]" />
    </div>
  );
}
