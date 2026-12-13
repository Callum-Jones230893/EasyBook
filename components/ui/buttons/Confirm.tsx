type ConfirmType = {
  form: string
  isPending: boolean
}

export const Confirm = ({ form, isPending }: ConfirmType) => {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="button"
    >
      {form === "login" ? <p>Sign in</p> : <p>Sign up</p>}
    </button>
  )
}
