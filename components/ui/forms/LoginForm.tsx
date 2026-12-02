"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/actions/schemas"
import { Login } from "@/actions/login-action"
import { ErrorMessage } from "../ErrorMessage"

import type { z } from "zod"

type LoginData = z.infer<typeof loginSchema>

export const LoginForm = () => {
  const router = useRouter()

  const [serverError, setServerError] = useState("")
  const [isPending, setIsPending] = useState(false)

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
      <form onSubmit={handleSubmit(onSubmit)} className="post-form">
        <label htmlFor="email">
          Enter your email
        </label>
        <input
          {...register("email")}
          placeholder="Email..."
        />
        {errors.email && <ErrorMessage error={errors.email.message!} />}

        <label htmlFor="password">
          Enter a password
        </label>
        <input
          {...register("password")}
          type="password"
          placeholder="Password..."
        />
        {errors.password && <ErrorMessage error={errors.password.message!} />}

        <button
          type="submit"
          disabled={isPending}
          className="flex justify-center"
        >
          {/* insert image or icon */}
        </button>
        {serverError && <ErrorMessage error={serverError} />}
      </form>
    </div>
  )
}
