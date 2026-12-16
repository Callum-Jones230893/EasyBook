import { ChatWrapper } from "@/components/chat/ChatWrapper"
import { ProfileWrapper } from "@/components/profile/ProfileWrapper"
import { connection } from "next/server"

export default async function Customer() {
  await connection()

  return (
    <div>
      <main className="grid min-h-screen md:grid-cols-2 pt-4">
        <section className="flex items-center justify-center p-6 md:p-12">
          <ProfileWrapper />
        </section>
        <section className="flex items-center justify-center p-6 md:p-12">
          <ChatWrapper />
        </section>
      </main>
    </div>
  )
}