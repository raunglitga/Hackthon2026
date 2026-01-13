import Hero from '@/components/home/Hero'
import FeaturedServices from '@/components/home/FeaturedServices'
import ExchangeRateWidget from '@/components/home/ExchangeRateWidget'
import NewsSection from '@/components/home/NewsSection'
import CEOTalkSection from '@/components/home/CEOTalkSection'
import QuickLinks from '@/components/home/QuickLinks'

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <FeaturedServices />
      <ExchangeRateWidget />
      <NewsSection />
      <CEOTalkSection />
    </>
  )
}
