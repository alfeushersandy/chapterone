'use client'

import { useEffect, useRef } from 'react'
import { Utensils, Package, Bike } from 'lucide-react'

export default function Services() {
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

  const services = [
    {
      icon: Utensils,
      title: 'Dine-In',
      description: 'Experience our cozy ambiance in person. Perfect for meetings, work, or catching up with friends.',
      features: ['Free WiFi', 'Comfortable seating', 'Air conditioned'],
      image: '/images/dinein.png',
    },
    {
      icon: Package,
      title: 'Curbside Pickup',
      description: 'Order ahead and pick up at your convenience. Skip the line and enjoy your favorites faster.',
      features: ['Quick pickup', 'Fresh preparation', 'Easy ordering'],
      image: '/images/counter.png',
    },
    {
      icon: Bike,
      title: 'Delivery via Grab & Gojek',
      description: 'Get Chapter One delivered to your doorstep through GrabFood and GoFood. Enjoy our quality coffee and meals at home.',
      features: ['Fast delivery', 'Secure packaging', 'Available on Grab & Gojek apps'],
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
  ]

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding bg-cafe-cream-100 reveal"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cafe-brown-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="heading-2 mt-4 mb-6">
            How Would You Like to Enjoy?
          </h2>
          <p className="text-lead text-cafe-black-700">
            Whether you want to dine in, pick up, or have it delivered, 
            we&apos;ve got you covered with the same great quality.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 reveal-child group"
            >
              {/* Image */}
              <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                style={{ backgroundImage: `url('${service.image}')` }}
              />
              
              {/* Content */}
              <div className="p-6">
                <div className="w-12 h-12 bg-cafe-brown-100 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-cafe-brown-600" />
                </div>
                <h3 className="text-xl font-semibold text-cafe-black-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-cafe-black-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-cafe-black-700">
                      <div className="w-1.5 h-1.5 bg-cafe-brown-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Order CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://linktr.ee/chapteronediponegoro"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Order
          </a>
        </div>
      </div>
    </section>
  )
}
