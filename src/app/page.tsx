import Hero from '@/components/Hero'
import About from '@/components/About'
import WhyChooseUs from '@/components/WhyChooseUs'
import Menu from '@/components/Menu'
import Services from '@/components/Services'
import Location from '@/components/Location'
import Reviews from '@/components/Reviews'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Script from 'next/script'

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "name": "Chapter One Cafe",
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ruko, Jl. Pangeran Diponegoro Jl. Kartini No.5",
      "addressLocality": "Magelang",
      "addressRegion": "Jawa Tengah",
      "postalCode": "56121",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-7.4797",
      "longitude": "110.2014"
    },
    "telephone": "+6289528739053",
    "priceRange": "Rp 25.000-50.000",
    "servesCuisine": "Cafe",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "12:00",
      "closes": "22:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "815"
    },
    "sameAs": [
      "https://linktr.ee/chapteronecafe"
    ],
    "offers": {
      "@type": "Offer",
      "priceCurrency": "IDR",
      "minPrice": "25000",
      "maxPrice": "50000"
    }
  }

  return (
    <>
      <Script
        id="schema-markup"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Menu />
        <Services />
        <Location />
        <Reviews />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
