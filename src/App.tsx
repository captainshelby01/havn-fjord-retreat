import { HeroSceneController } from './components/HeroSceneController'
import { IntroductionSection } from './components/IntroductionSection'
import { SkipLink } from './components/SkipLink'

export default function App() {
  return (
    <>
      <SkipLink />
      <main>
        <HeroSceneController />
        <IntroductionSection />
      </main>
    </>
  )
}
