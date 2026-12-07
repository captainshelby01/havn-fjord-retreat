import { ExperienceSection } from './components/ExperienceSection'
import { GallerySection } from './components/GallerySection'
import { HeroSceneController } from './components/HeroSceneController'
import { IntroductionSection } from './components/IntroductionSection'
import { LocationSection } from './components/LocationSection'
import { ReviewsSection } from './components/ReviewsSection'
import { RoomsSection } from './components/RoomsSection'
import { ScrolledHeader } from './components/ScrolledHeader'
import { SiteFooter } from './components/SiteFooter'
import { SkipLink } from './components/SkipLink'
import { TheHouseSection } from './components/TheHouseSection'
import { EnquiryProvider } from './context/EnquiryContext'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <EnquiryProvider>
      <SkipLink />
      <ScrolledHeader />
      <main>
        <HeroSceneController />
        <IntroductionSection />
        <TheHouseSection />
        <RoomsSection />
        <ExperienceSection />
        <GallerySection />
        <LocationSection />
        <ReviewsSection />
      </main>
      <SiteFooter />
    </EnquiryProvider>
  )
}
