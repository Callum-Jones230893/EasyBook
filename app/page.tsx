import { HeroWrapper } from "@/components/hero/HeroWrapper"
import { FormWrapper } from "@/components/ui/forms/FormWrapper"

export default async function Home() {

  return (
    <div className="flex flex-col flex-1 bg-zinc-50">
      <main className="grid min-h-screen md:grid-cols-2">
        <section className="flex items-center justify-center bg-[#1C2F46]">
          <HeroWrapper />
        </section>
        <section className="flex items-center justify-center p-6 md:p-12">
          <FormWrapper />
        </section>
      </main>
    </div>
  );
}
