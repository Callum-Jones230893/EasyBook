"use client"

import { useState } from "react"
import { SignInForm } from "./SignInForm"
import { SignupForm } from "./SignupForm"

export const FormWrapper = () => {
  const [signup, setSignup] = useState<boolean>(false)

  return (
    <div>
      {!signup && <SignInForm signup={signup} setSignup={setSignup} />}
      {signup && <SignupForm signup={signup} setSignup={setSignup} />}
    </div>
  )
}
