"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/actions/schemas"
import { Login } from "@/actions/login-action"
import { ErrorMessage } from "../ErrorMessage"

import type { z } from "zod"
import { Confirm } from "../buttons/Confirm"

type LoginData = z.infer<typeof loginSchema>

export const SignInForm = () => {
  const router = useRouter()

  const [serverError, setServerError] = useState<string>("")
  const [isPending, setIsPending] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (values: LoginData) => {
    setIsPending(true)
    setServerError("")

    try {
      await Login(values)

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
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8"
      >
        <label htmlFor="email">Enter your email</label>
        <input {...register("email")} placeholder="Email..." />
        {errors.email && <ErrorMessage error={errors.email.message!} />}

        <label htmlFor="password">Enter a password</label>
        <input
          {...register("password")}
          type="password"
          placeholder="Password..."
        />
        {errors.password && <ErrorMessage error={errors.password.message!} />}

        <Confirm form="login" isPending={isPending} />
        {serverError && <ErrorMessage error={serverError} />}
      </form>
    </div>
  )
}
