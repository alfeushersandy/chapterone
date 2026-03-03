'use client'

import { useEffect, useRef } from 'react'
import { Coffee, Users, Clock } from 'lucide-react'

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="section-padding bg-white reveal"
    >
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div 
                className="h-64 rounded-2xl bg-cover bg-center shadow-lg reveal-child hover:scale-105 transition-transform duration-300"
                style={{
                  backgroundImage: "url('/images/suasana.png')",
                }}
              />
              <div 
                className="h-40 rounded-2xl bg-cover bg-center shadow-lg reveal-child hover:scale-105 transition-transform duration-300"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80')",
                }}
              />
            </div>
            <div className="space-y-4 pt-8">
              <div 
                className="h-40 rounded-2xl bg-cover bg-center shadow-lg reveal-child hover:scale-105 transition-transform duration-300"
                style={{
                  backgroundImage: "url('/images/suasana2.png')",
                }}
              />
              <div 
                className="h-64 rounded-2xl bg-cover bg-center shadow-lg reveal-child hover:scale-105 transition-transform duration-300"
                style={{
                  backgroundImage: "url('/images/makanan.png')",
                }}
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-cafe-brown-600 font-semibold text-sm uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="heading-2 mt-4 mb-6">
              Where Every Cup Tells a Story
            </h2>
            <p className="text-lead text-cafe-black-700 mb-6 font-story leading-relaxed">
              Just like the first chapter of a great book, Chapter One Cafe is where 
              your Magelang journey begins. Nestled in the heart of the city, we&apos;ve 
              crafted a space where time slows down and every moment becomes a memory.
            </p>
            <p className="text-cafe-black-600 mb-8 leading-relaxed">
              Whether you&apos;re here to catch up with old friends, find inspiration for 
              your next big idea, or simply savor a perfectly crafted cup of coffee, 
              our cozy ambiance welcomes you to write your own story.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center reveal-child">
                <div className="w-12 h-12 bg-cafe-brown-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Coffee className="w-6 h-6 text-cafe-brown-600" />
                </div>
                <h3 className="font-semibold text-cafe-black-900 mb-1">Quality Coffee</h3>
                <p className="text-sm text-cafe-black-600">Expertly crafted brews</p>
              </div>
              <div className="text-center reveal-child">
                <div className="w-12 h-12 bg-cafe-brown-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-cafe-brown-600" />
                </div>
                <h3 className="font-semibold text-cafe-black-900 mb-1">Cozy Space</h3>
                <p className="text-sm text-cafe-black-600">Perfect for gatherings</p>
              </div>
              <div className="text-center reveal-child">
                <div className="w-12 h-12 bg-cafe-brown-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-cafe-brown-600" />
                </div>
                <h3 className="font-semibold text-cafe-black-900 mb-1">All Day</h3>
                <p className="text-sm text-cafe-black-600">Open from 12 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
