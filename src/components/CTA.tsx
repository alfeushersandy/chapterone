'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTA() {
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

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="section-padding bg-cover bg-center relative reveal"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-cafe-black-900/90 to-cafe-brown-900/80" />

      {/* Content */}
      <div className="relative z-10 container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 text-white mb-6 font-story">
            Start Your Day with Chapter One
          </h2>
          <p className="text-xl text-cafe-cream-200 mb-10 max-w-2xl mx-auto">
            Whether you&apos;re craving quality coffee, a cozy workspace, or a place to 
            create memories, we&apos;re here to be the first chapter of your story.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://linktr.ee/chapteronediponegoro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Order Now
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://www.google.com/maps/dir/?q=Chapter+One+Cafe+Magelang"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-white text-cafe-brown-700 border-white hover:bg-cafe-brown-600 hover:text-white"
            >
              Get Directions
            </a>
            <a
              href="tel:+6289528739053"
              className="inline-flex items-center gap-2 text-white hover:text-cafe-cream-300 font-medium transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
