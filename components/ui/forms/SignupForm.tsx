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

export const SignupForm = ({ signup, setSignup }: SignupFormType) => {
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
      await Signup(values)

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
    }
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8 min-h-[430px]">
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 min-h-[264px]">
        <label htmlFor="username" className="text-sm font-medium leading-none">
          Enter your name
        </label>
        <input
          {...register("name")}
          placeholder="Name..."
          className="flex h-9 w-full rounded-md border border-zinc-500/30 px-3 py-1 shadow-sm disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
        {errors.name && <ErrorMessage error={errors.name.message!} />}

        <label htmlFor="email" className="text-sm font-medium leading-none">
          Enter your email
        </label>
        <input
          {...register("email")}
          placeholder="Email..."
          className="flex h-9 w-full rounded-md border border-zinc-500/30 bg-transparent px-3 py-1 shadow-sm disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
        {errors.email && <ErrorMessage error={errors.email.message!} />}

        <label htmlFor="password" className="text-sm font-medium leading-none">
          Enter a password
        </label>
        <input
          {...register("password")}
          type="password"
          placeholder="Password..."
          className="flex h-9 w-full rounded-md border border-zinc-500/30 bg-transparent px-3 py-1 shadow-sm disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
        {errors.password && <ErrorMessage error={errors.password.message!} />}

        <Confirm form="login" isPending={isPending} />
        {serverError && <ErrorMessage error={serverError} />}
      </form>
      <div className="flex flex-col items-center space-y-2 my-2">
        <span>or</span>
        <span onClick={() => setSignup(false)}>Sign in</span>
      </div>
    </div>
  )
}
