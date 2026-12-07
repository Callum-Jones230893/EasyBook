import { ChatWrapper } from "@/components/chat/ChatWrapper"
import { ProfileWrapper } from "@/components/profile/ProfileWrapper"

export default async function Customer() {
  return (
    <div>
      <main className="grid min-h-screen md:grid-cols-2">
        <section className="flex items-center justify-center bg-[#1C2F46]">
          <ProfileWrapper />
        </section>
        <section className="flex items-center justify-center p-6 md:p-12">
          <ChatWrapper />
        </section>
      </main>
    </div>
  )
}