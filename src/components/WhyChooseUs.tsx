'use client'

import { useEffect, useRef } from 'react'
import { Star, Wallet, MapPin, Truck } from 'lucide-react'

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.classList.add('active')
        } else {
          sectionRef.current?.classList.remove('active')
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Star,
      title: '4.9 Rating',
      description: '815+ happy customers on Google Reviews',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100',
    },
    {
      icon: Wallet,
      title: 'Affordable Prices',
      description: 'Quality experiences from Rp 25-50K',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: MapPin,
      title: 'Prime Location',
      description: 'Heart of Magelang, easy to reach',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Truck,
      title: 'Multiple Services',
      description: 'Dine-in, Pickup & Delivery available',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ]

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="section-padding bg-cafe-cream-100 reveal"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cafe-brown-600 font-semibold text-sm uppercase tracking-wider">
            Why We&apos;re Special
          </span>
          <h2 className="heading-2 mt-4 mb-6">
            More Than Just a Cafe
          </h2>
          <p className="text-lead text-cafe-black-700">
            Discover why hundreds of customers rate us 4.9 stars and keep coming back 
            for more unforgettable moments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 reveal-child"
            >
              <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-cafe-black-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-cafe-black-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-cafe-brown-700 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="reveal-child">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">4.9</div>
              <div className="text-cafe-cream-300">Average Rating</div>
            </div>
            <div className="reveal-child">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">815+</div>
              <div className="text-cafe-cream-300">Happy Reviews</div>
            </div>
            <div className="reveal-child">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50K</div>
              <div className="text-cafe-cream-300">Max Price (Rp)</div>
            </div>
            <div className="reveal-child">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">12PM</div>
              <div className="text-cafe-cream-300">Daily Opening</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
