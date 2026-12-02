"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "@/actions/schemas"
import { Signup } from "@/actions/signup-action"
import { ErrorMessage } from "../ErrorMessage"

import type { z } from "zod"
import { Confirm } from "../buttons/Confirm"

type SignupData = z.infer<typeof signUpSchema>

export const SignupForm = () => {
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
    <div className="flex flex-col">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8"
      >
        <label htmlFor="username">Enter your name</label>
        <input {...register("name")} placeholder="Name..." />
        {errors.name && <ErrorMessage error={errors.name.message!} />}

        <label htmlFor="email">Enter your email</label>
        <input
          {...register("email")}
          placeholder="Email..."
          className="flex h-9 w-full rounded-md border border-zinc-500/30 bg-transparent px-3 py-1 shadow-sm disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
        {errors.email && <ErrorMessage error={errors.email.message!} />}

        <label htmlFor="password">Enter a password</label>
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
    </div>
  )
}
