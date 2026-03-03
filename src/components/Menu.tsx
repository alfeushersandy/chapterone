'use client'

import { useEffect, useRef } from 'react'
import { ExternalLink, Coffee, GlassWater, Sandwich } from 'lucide-react'

export default function Menu() {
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

  const menuCategories = [
    {
      icon: Coffee,
      title: 'Coffee Series',
      items: [
        { name: 'Signature Latte', price: 'Rp 32.000', description: 'Smooth espresso with steamed milk' },
        { name: 'Cappuccino', price: 'Rp 30.000', description: 'Classic Italian coffee with foam' },
        { name: 'Americano', price: 'Rp 28.000', description: 'Rich espresso with hot water' },
        { name: 'Caramel Macchiato', price: 'Rp 35.000', description: 'Vanilla, milk, espresso & caramel' },
      ],
    },
    {
      icon: GlassWater,
      title: 'Non-Coffee',
      items: [
        { name: 'Chocolate Signature', price: 'Rp 30.000', description: 'Rich Belgian chocolate drink' },
        { name: 'Matcha Latte', price: 'Rp 32.000', description: 'Premium Japanese matcha' },
        { name: 'Red Velvet', price: 'Rp 33.000', description: 'Creamy red velvet flavor' },
        { name: 'Fresh Lychea', price: 'Rp 28.000', description: 'Refreshing lychee tea' },
      ],
    },
    {
      icon: Sandwich,
      title: 'Light Meals',
      items: [
        { name: 'Croissant', price: 'Rp 25.000', description: 'Buttery, flaky pastry' },
        { name: 'Club Sandwich', price: 'Rp 45.000', description: 'Triple decker with chicken' },
        { name: 'Pasta Carbonara', price: 'Rp 48.000', description: 'Creamy Italian pasta' },
        { name: 'French Fries', price: 'Rp 22.000', description: 'Crispy golden fries' },
      ],
    },
  ]

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="section-padding bg-white reveal"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cafe-brown-600 font-semibold text-sm uppercase tracking-wider">
            Our Menu
          </span>
          <h2 className="heading-2 mt-4 mb-6">
            Crafted with Care
          </h2>
          <p className="text-lead text-cafe-black-700">
            From signature coffee to delicious light meals, every item is prepared 
            with premium ingredients and love.
          </p>
        </div>

        {/* Menu Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {menuCategories.map((category) => (
            <div
              key={category.title}
              className="bg-cafe-cream-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 reveal-child"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-cafe-brown-600 rounded-lg flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-cafe-black-900">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-4">
                {category.items.map((item) => (
                  <div key={item.name} className="border-b border-cafe-cream-200 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium text-cafe-black-900">{item.name}</span>
                      <span className="text-cafe-brown-600 font-semibold">{item.price}</span>
                    </div>
                    <p className="text-sm text-cafe-black-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://drive.google.com/file/d/12UGUe1qYhqyVM-HyXHx9w9g7-01vL5kQ/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-primary"
          >
            View Full Menu
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
