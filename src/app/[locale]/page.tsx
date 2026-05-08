import Hero from '@/components/Hero'
import Values from '@/components/Values'
import Services from '@/components/Services'
import PilotProcess from '@/components/PilotProcess'
import Compliance from '@/components/Compliance'
import Contact from '@/components/Contact'

export default async function EnglishPage() {
  return (
    <>
      <Hero />
      <Values />
      <Services />
      <PilotProcess />
      <Compliance />
      <Contact />
    </>
  )
}