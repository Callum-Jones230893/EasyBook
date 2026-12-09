export const ChatMessage = ({ text }: { text: string }) => (
  <div className="inline-block max-w-[85%] rounded-2xl bg-zinc-100 px-4 py-2.5 text-sm text-zinc-900">
    {text}
  </div>
)