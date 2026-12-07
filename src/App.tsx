import { HeroSceneController } from './components/HeroSceneController'
import { IntroductionSection } from './components/IntroductionSection'
import { TheHouseSection } from './components/TheHouseSection'
import { RoomsSection } from './components/RoomsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { SkipLink } from './components/SkipLink'

export default function App() {
  return (
    <>
      <SkipLink />
      <main>
        <HeroSceneController />
        <IntroductionSection />
        <TheHouseSection />
        <RoomsSection />
        <ExperienceSection />
      </main>
    </>
  )
}
