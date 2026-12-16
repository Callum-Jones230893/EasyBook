import { HeroSubtitle } from "./HeroSubtitle"
import { HeroTitle } from "./HeroTitle"
import { HeroUnderText } from "./HeroUnderText"

export const HeroWrapper = () => {
  return (
    <div className="flex flex-col w-62.5 py-10">
      <HeroSubtitle />
      <HeroTitle />
      <HeroUnderText />
    </div>
  )
}
