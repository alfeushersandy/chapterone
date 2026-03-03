'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react'

export default function Location() {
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
      id="location"
      ref={sectionRef}
      className="section-padding bg-white reveal"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cafe-brown-600 font-semibold text-sm uppercase tracking-wider">
            Find Us
          </span>
          <h2 className="heading-2 mt-4 mb-6">
            Visit Chapter One Cafe
          </h2>
          <p className="text-lead text-cafe-black-700">
            Located in the heart of Magelang, we&apos;re easy to reach and ready to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl h-96 lg:h-auto reveal-child">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.987654321!2d110.199!3d-7.4797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjgnNDYuOSJTIDExMMKwMTInMDYuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chapter One Cafe Location"
              className="w-full h-full"
            />
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-start gap-4 reveal-child">
              <div className="w-12 h-12 bg-cafe-brown-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-cafe-brown-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-cafe-black-900 mb-2">
                  Address
                </h3>
                <p className="text-cafe-black-600 leading-relaxed">
                  Ruko, Jl. Pangeran Diponegoro<br />
                  Jl. Kartini No.5, Magelang<br />
                  Jawa Tengah 56121, Indonesia
                </p>
                <a
                  href="https://www.google.com/maps/dir/?q=Chapter+One+Cafe+Magelang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cafe-brown-600 hover:text-cafe-brown-700 font-medium mt-3"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4 reveal-child">
              <div className="w-12 h-12 bg-cafe-brown-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-cafe-brown-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-cafe-black-900 mb-2">
                  Opening Hours
                </h3>
                <div className="space-y-1 text-cafe-black-600">
                  <div className="flex justify-between min-w-[200px]">
                    <span>Monday - Sunday</span>
                    <span className="font-medium">12:00 PM - 10:00 PM</span>
                  </div>
                  <p className="text-sm text-cafe-brown-600 mt-2">
                    *Hours may vary on public holidays
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start gap-4 reveal-child">
              <div className="w-12 h-12 bg-cafe-brown-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-cafe-brown-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-cafe-black-900 mb-2">
                  Contact Us
                </h3>
                <a
                  href="tel:+6289528739053"
                  className="text-cafe-black-600 hover:text-cafe-brown-600 transition-colors block"
                >
                  0895-2873-9053
                </a>
                <a
                  href="https://wa.me/6289528739053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg mt-4 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Google Maps Code */}
            <div className="bg-cafe-cream-50 rounded-xl p-4 reveal-child">
              <p className="text-sm text-cafe-black-600">
                <span className="font-semibold">Google Maps Code:</span> G6F7+FQ Magelang, Kota Magelang, Jawa Tengah
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
