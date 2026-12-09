type ConfirmType = {
  form: string
  isPending: boolean
}

export const Confirm = ({ form, isPending }: ConfirmType) => {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="text-center w-full px-4 py-2 h-9 rounded-[10px] shadow bg-[#3689dd]"
    >
      {form === "login" ? <p>Sign in</p> : <p>Sign up</p>}
    </button>
  )
}
