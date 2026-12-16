export const ProfileField = ({ text }: { text: string | null }) => {
  return (
    <div className="md:px-4 py-2.5 text-sm">
      {text}
    </div>
  )
}