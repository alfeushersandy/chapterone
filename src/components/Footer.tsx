'use client'

import { MapPin, Phone, Clock, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Services', href: '#services' },
    { name: 'Location', href: '#location' },
    { name: 'Reviews', href: '#reviews' },
  ]

  return (
    <footer className="bg-cafe-black-950 text-cafe-cream-200">
      <div className="container-custom">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-story text-white mb-4">
              Chapter One
            </h3>
            <p className="text-cafe-cream-300 leading-relaxed mb-6">
              Every great story begins at Chapter One. Join us in the heart of 
              Magelang for quality coffee, cozy ambiance, and unforgettable moments.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-cafe-brown-700 hover:bg-cafe-brown-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cafe-brown-700 hover:bg-cafe-brown-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cafe-brown-700 hover:bg-cafe-brown-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cafe-cream-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cafe-brown-400 flex-shrink-0 mt-0.5" />
                <span className="text-cafe-cream-300">
                  Jl. Pangeran Diponegoro<br />
                  Jl. Kartini No.5, Magelang
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cafe-brown-400 flex-shrink-0" />
                <a href="tel:+6289528739053" className="text-cafe-cream-300 hover:text-white transition-colors">
                  0895-2873-9053
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Opening Hours</h4>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-cafe-brown-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-cafe-cream-300">
                  Monday - Sunday
                </p>
                <p className="text-white font-medium">
                  12:00 PM - 10:00 PM
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/6289528739053"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cafe-brown-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cafe-cream-400 text-sm text-center md:text-left">
              &copy; {currentYear} Chapter One Cafe. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-cafe-cream-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-cafe-cream-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
