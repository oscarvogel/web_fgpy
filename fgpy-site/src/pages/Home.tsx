import Seo from '../components/Seo'
import HeroMosaic from '../sections/HeroMosaic'
import Ticker from '../sections/Ticker'
import Featured from '../sections/Featured'
import Process from '../sections/Process'
import Gallery from '../sections/Gallery'
import ServicesIndex from '../sections/ServicesIndex'
import Stats from '../sections/Stats'
import Manifesto from '../sections/Manifesto'
import Faq from '../sections/Faq'
import Quote from '../sections/Quote'
import { faq } from '../content/faq'

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function Home() {
  return (
    <>
      <Seo
        title="Forestal Paraguay | Chips de biomasa y servicios forestales"
        description="Chips de biomasa y servicios forestales integrales para la industria en Encarnación, Itapúa: trozado, transporte, caminos y abastecimiento."
        path="/"
        jsonLd={[faqLd]}
      />
      <HeroMosaic />
      <Ticker />
      <Stats />
      <Featured />
      <Process />
      <Gallery />
      <ServicesIndex />
      <Manifesto />
      <Faq />
      <Quote />
    </>
  )
}
