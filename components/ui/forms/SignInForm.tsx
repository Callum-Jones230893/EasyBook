"use client"

import { Dispatch, SetStateAction, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/actions/schemas"
import { Login } from "@/actions/login-action"
import { ErrorMessage } from "../ErrorMessage"
import type { z } from "zod"
import { Confirm } from "../buttons/Confirm"

type LoginData = z.infer<typeof loginSchema>

type LoginFormType = {
  signup: boolean
  setSignup: Dispatch<SetStateAction<boolean>>
}

export const SignInForm = ({ setSignup }: LoginFormType) => {
  const [serverError, setServerError] = useState<string>("")
  const [isPending, setIsPending] = useState<boolean>(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (values: LoginData) => {
    setIsPending(true)
    setServerError("")

    try {
      const profile = await Login(values)
      const redirect = profile.role === "admin" ? "/admin" : "/customer"

    if ("error" in profile && profile.error) {
      setServerError(profile.error)
      return
    }

      window.location.href = redirect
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
    <div className="w-full max-w-65 rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8 min-h-107.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-between mt-6 space-y-4 min-h-66"
      >
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none">
              Enter your email
            </label>
            <input
              {...register("email")}
              placeholder="Email..."
              className="flex h-9 w-full rounded-md border border-zinc-500/30 px-3 py-1 shadow-sm md:text-sm"
            />
            {errors.email && <ErrorMessage error={errors.email.message!} />}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium leading-none"
            >
              Enter your password
            </label>
            <input
              className="flex h-9 w-full rounded-md border border-zinc-500/30 px-3 py-1 shadow-sm md:text-sm"
              {...register("password")}
              type="password"
              placeholder="Password..."
            />
            {errors.password && (
              <ErrorMessage error={errors.password.message!} />
            )}
          </div>
        </div>
        <div className="mx-auto">
          <Confirm form="login" isPending={isPending} />
          {serverError && <ErrorMessage error={serverError} />}
        </div>
      </form>
      <div className="flex flex-col items-center space-y-2 my-2">
        <span>or</span>
        <span onClick={() => setSignup(true)} className="cursor-pointer text-blue-800 hover:text-blue-600">Sign up</span>
      </div>
    </div>
  )
}
