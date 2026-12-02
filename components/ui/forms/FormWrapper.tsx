"use client"

import { useState } from "react"
import { SignInForm } from "./SignInForm"
import { SignupForm } from "./SignupForm"

export const FormWrapper = () => {
  const [signup, setSignup] = useState<boolean>(false)

  return (
    <>
      {!signup && <SignInForm />}
      {signup && <SignupForm />}
    </>
  )
}
