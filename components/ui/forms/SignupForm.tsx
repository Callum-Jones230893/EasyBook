"use client"

import { Dispatch, SetStateAction, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "@/actions/schemas"
import { Signup } from "@/actions/signup-action"
import { ErrorMessage } from "../ErrorMessage"
import type { z } from "zod"
import { Confirm } from "../buttons/Confirm"

type SignupData = z.infer<typeof signUpSchema>

type SignupFormType = {
  signup: boolean
  setSignup: Dispatch<SetStateAction<boolean>>
}

export const SignupForm = ({ setSignup }: SignupFormType) => {
  const router = useRouter()

  const [serverError, setServerError] = useState("")
  const [isPending, setIsPending] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (values: SignupData) => {
    setIsPending(true)
    setServerError("")

    try {
      const signUp = await Signup(values)

      if ("error" in signUp && signUp.error) {
        setServerError(signUp.error)
        return
      }

      router.push("/")
      router.refresh()
    } catch (error) {
      if (error instanceof Error) {
        setServerError(error.message)
      } else {
        setServerError("Something went wrong. Please try again.")
      }
    } finally {
      setIsPending(false)
      setSignup(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8 min-h-107.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-evenly  mt-6 space-y-4 min-h-66"
      >
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="text-sm font-medium leading-none"
          >
            Enter your full name
          </label>
          <input
            {...register("full_name")}
            placeholder="Name..."
            className="flex h-9 w-full rounded-md border border-zinc-500/30 px-3 py-1 shadow-sm md:text-sm"
          />
          {errors.full_name && (
            <ErrorMessage error={errors.full_name.message!} />
          )}
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium leading-none">
            Enter your email
          </label>
          <input
            {...register("email")}
            placeholder="Email..."
            className="flex h-9 w-full rounded-md border border-zinc-500/30 bg-transparent px-3 py-1 shadow-sm md:text-sm"
          />
          {errors.email && <ErrorMessage error={errors.email.message!} />}
        </div>
        <div>
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none"
          >
            Enter a password
          </label>
          <input
            {...register("password")}
            type="password"
            placeholder="Password..."
            className="flex h-9 w-full rounded-md border border-zinc-500/30 bg-transparent px-3 py-1 shadow-sm md:text-sm"
          />
          {errors.password && <ErrorMessage error={errors.password.message!} />}
        </div>
        <div className="mx-auto">
          <Confirm form="sign up" isPending={isPending} />
          {serverError && <ErrorMessage error={serverError} />}
        </div>
      </form>
      <div className="flex flex-col items-center space-y-2 my-2">
        <span>or</span>
        <span
          onClick={() => setSignup(false)}
          className="cursor-pointer text-blue-800 hover:text-blue-600"
        >
          Sign in
        </span>
      </div>
    </div>
  )
}
