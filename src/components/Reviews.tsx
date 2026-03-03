'use client'

import { useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'

export default function Reviews() {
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

  const testimonials = [
    {
      name: 'Sarah Amelia',
      rating: 5,
      text: 'The ambiance is perfect for working or hanging out with friends. Their signature latte is a must-try! Definitely the best cafe in Magelang.',
      date: '2 weeks ago',
    },
    {
      name: 'Dimas Pratama',
      rating: 5,
      text: 'Great coffee at affordable prices. The staff is friendly and the place is always clean. My go-to spot for weekend chill sessions.',
      date: '1 month ago',
    },
    {
      name: 'Rina Kusuma',
      rating: 5,
      text: 'Love the cozy atmosphere! Perfect for reading or having deep conversations. The chocolate signature is amazing. Highly recommended!',
      date: '3 weeks ago',
    },
    {
      name: 'Andi Wijaya',
      rating: 5,
      text: 'Been coming here since they opened. Consistent quality, great service, and the location is super convenient. Worth every rupiah!',
      date: '1 week ago',
    },
    {
      name: 'Fitri Handayani',
      rating: 5,
      text: 'The pasta carbonara is delicious! Not just coffee, their food is also top-notch. Great place for dates or family gatherings.',
      date: '2 months ago',
    },
    {
      name: 'Reza Maulana',
      rating: 5,
      text: 'Fast WiFi, comfortable seating, and excellent coffee. What more could you ask for? This is my favorite workspace in Magelang.',
      date: '3 weeks ago',
    },
  ]

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="section-padding bg-cafe-brown-700 reveal"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cafe-cream-300 font-semibold text-sm uppercase tracking-wider">
            Customer Reviews
          </span>
          <h2 className="heading-2 mt-4 mb-6 text-white">
            What Our Customers Say
          </h2>
          
          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-white mb-2">4.9</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-cafe-cream-300">Based on 815 reviews</div>
            </div>
          </div>

          {/* Google Reviews Badge */}
          <a
            href="https://www.google.com/maps/search/Chapter+One+Cafe+Magelang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-cafe-black-800 px-6 py-3 rounded-full font-medium mt-8 hover:bg-cafe-cream-100 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S14.86 2 12.2 2C6.73 2 2 6.48 2 12c0 5.52 4.73 10 10.2 10 5.22 0 8.9-3.67 8.9-9.29 0-.68-.05-1.1-.05-1.61z"/>
            </svg>
            Read All Reviews on Google
          </a>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300 reveal-child"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-cafe-brown-200 mb-4" />
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-cafe-black-700 leading-relaxed mb-4">
                &quot;{testimonial.text}&quot;
              </p>
              
              {/* Author */}
              <div className="flex items-center justify-between">
                <span className="font-semibold text-cafe-black-900">
                  {testimonial.name}
                </span>
                <span className="text-sm text-cafe-black-500">
                  {testimonial.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
