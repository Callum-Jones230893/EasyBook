import { SignOutButton } from "./buttons/SignOutButton"

export const Header = () => {
  return (
    <div className="flex flex-col">
      <h1 className="grid md:grid-cols-2 uppercase font-bold leading tracking-widest w-full">
        <div className="flex justify-end px-2 bg-[#1C2F46] py-6">
          <p className="text-zinc-50 text-2xl">Easy</p>
        </div>
        <div className="bg-zinc-50 px-2 py-6">
          <p className="text-[#1C2F46] text-2xl">Book</p>
        </div>
      </h1>
      <div className="flex justify-end w-full px-10">
        <SignOutButton />
      </div>
    </div>
  )
}
