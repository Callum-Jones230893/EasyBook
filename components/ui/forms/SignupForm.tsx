"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "@/actions/schemas"
import { Signup } from "@/actions/signup-action"
import { ErrorMessage } from "../ErrorMessage"

import type { z } from "zod"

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
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="username">
          Enter your name
        </label>
        <input
          {...register("username")}
          placeholder="Name..."
        />
        {errors.name && <ErrorMessage error={errors.name.message!} />}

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
          {/* add image or icon */}
        </button>
        {serverError && <ErrorMessage error={serverError} />}
      </form>
    </div>
  )
}
