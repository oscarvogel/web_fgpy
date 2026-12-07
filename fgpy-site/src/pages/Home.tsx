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

export default function Home() {
  return (
    <>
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
