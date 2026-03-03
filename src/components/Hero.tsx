'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Star, ChevronDown } from 'lucide-react'

export default function Hero() {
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
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden reveal-hero"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/heroimage.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-black-900/70 via-cafe-black-900/50 to-cafe-cream-50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4 pt-20">
        {/* Rating Badge */}
        <div className="reveal-hero-child inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-cafe-black-800 font-semibold">
            4.9 (815 reviews)
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="heading-1 text-white mb-6 font-story reveal-hero-child">
          Every Great Story<br />
          <span className="text-cafe-cream-300">Begins at Chapter One</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lead text-white/90 max-w-2xl mx-auto mb-8 reveal-hero-child">
          Discover Magelang&apos;s most beloved cafe. Quality coffee, cozy ambiance, 
          and affordable prices starting at Rp 25.000.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal-hero-child">
          <a href="#menu" className="btn-primary min-w-[160px]">
            View Menu
          </a>
          <a
            href="https://linktr.ee/chapteronediponegoro"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary min-w-[160px] bg-white text-cafe-brown-700 border-white hover:bg-cafe-brown-600 hover:text-white"
          >
            Order Now
          </a>
          <a
            href="https://www.google.com/maps/dir/?q=Chapter+One+Cafe+Magelang"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary min-w-[160px] bg-transparent text-white border-white hover:bg-white hover:text-cafe-brown-700"
          >
            Get Directions
          </a>
        </div>

        {/* Price Info */}
        <div className="mt-12 text-white/80 reveal-hero-child">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">
              Jl. Pangeran Diponegoro Jl. Kartini No.5, Magelang
            </span>
          </div>
          <p className="text-sm mt-2">
            Rp 25.000 – 50.000 per person
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/70" />
      </div>

      <style jsx>{`
        .reveal-hero {
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .reveal-hero.active {
          opacity: 1;
          transform: translateY(0);
        }
        
        .reveal-hero-child {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .reveal-hero.active .reveal-hero-child {
          opacity: 1;
          transform: translateY(0);
        }
        
        .reveal-hero.active .reveal-hero-child:nth-child(1) {
          transition-delay: 0.1s;
        }
        
        .reveal-hero.active .reveal-hero-child:nth-child(2) {
          transition-delay: 0.2s;
        }
        
        .reveal-hero.active .reveal-hero-child:nth-child(3) {
          transition-delay: 0.3s;
        }
        
        .reveal-hero.active .reveal-hero-child:nth-child(4) {
          transition-delay: 0.4s;
        }
        
        .reveal-hero.active .reveal-hero-child:nth-child(5) {
          transition-delay: 0.5s;
        }
      `}</style>
    </section>
  )
}
