export const ProfileField = ({ text }: { text: string | null }) => {
  return (
    <div className="px-4 py-2.5 text-sm text-zinc-300">
      {text}
    </div>
  )
}