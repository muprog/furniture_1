'use client'

import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

// Modern Furniture House – Single Page (Next.js app/page.tsx)
// Mobile-first, clean landing with products, categories, reviews, and contacts.
// TailwindCSS + Framer Motion

// Demo product data (each product has a roomCategory field)
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Nordi Lounge Chair',
    price: 189.99,
    badge: 'New',
    rating: 4.7,
    img: '/Images/living1.webp',
    color: 'Walnut / Linen',
    roomCategory: 'Living Room',
  },
  {
    id: 'p2',
    name: 'Aster Modular Sofa',
    price: 899.0,
    badge: 'Bestseller',
    rating: 4.9,
    img: '/Images/living2.jpeg',
    color: 'Fog Grey',
    roomCategory: 'Living Room',
  },
  {
    id: 'p3',
    name: 'Solace Coffee Table',
    price: 219.5,
    badge: 'Limited',
    rating: 4.5,
    img: '/Images/living3.jpg',
    color: 'Ash Oak',
    roomCategory: 'Living Room',
  },
  {
    id: 'p4',
    name: 'Somnus Bedframe',
    price: 749.0,
    badge: 'Classic',
    rating: 4.8,
    img: '/Images/bedroom1.jpeg',
    color: 'Natural Oak',
    roomCategory: 'Bedroom',
  },
  {
    id: 'p41',
    name: 'Somnus Bedframe',
    price: 749.0,
    badge: 'Classic',
    rating: 4.8,
    img: '/Images/bedroom2.jpg',
    color: 'Natural Oak',
    roomCategory: 'Bedroom',
  },
  {
    id: 'p412',
    name: 'Somnus Bedframe',
    price: 749.0,
    badge: 'Classic',
    rating: 4.8,
    img: '/Images/bedroom3.jpg',
    color: 'Natural Oak',
    roomCategory: 'Bedroom',
  },
  {
    id: 'p5',
    name: 'Dune Dining Table',
    price: 499.0,
    badge: 'Featured',
    rating: 4.6,
    img: '/Images/dining1.jpg',
    color: 'Birch',
    roomCategory: 'Dining',
  },
  {
    id: 'p51',
    name: 'Dune Dining Table',
    price: 499.0,
    badge: 'Featured',
    rating: 4.6,
    img: '/Images/dining2.jpg',
    color: 'Birch',
    roomCategory: 'Dining',
  },
  {
    id: 'p52',
    name: 'Dune Dining Table',
    price: 499.0,
    badge: 'Featured',
    rating: 4.6,
    img: '/Images/dining3.jpg',
    color: 'Birch',
    roomCategory: 'Dining',
  },
  {
    id: 'p6',
    name: 'Mesa Work Desk',
    price: 299.0,
    badge: 'Ergo',
    rating: 4.5,
    img: '/Images/workspace1.jpg',
    color: 'Maple',
    roomCategory: 'Workspace',
  },
  {
    id: 'p61',
    name: 'Mesa Work Desk',
    price: 299.0,
    badge: 'Ergo',
    rating: 4.5,
    img: '/Images/workspace2.jpg',
    color: 'Maple',
    roomCategory: 'Workspace',
  },
  {
    id: 'p62',
    name: 'Mesa Work Desk',
    price: 299.0,
    badge: 'Ergo',
    rating: 4.5,
    img: '/Images/workspace3.jpg',
    color: 'Maple',
    roomCategory: 'Workspace',
  },
]

const CATEGORIES = [
  {
    id: 'c1',
    title: 'Living Room',
    blurb: 'Relaxed silhouettes & soft textures',
    img: '/Images/living1.webp',
  },
  {
    id: 'c2',
    title: 'Bedroom',
    blurb: 'Calming palettes for deeper sleep',
    img: '/Images/bedroom2.jpg',
  },

  {
    id: 'c3',
    title: 'Dining',
    blurb: 'Gather around handcrafted tables',
    img: '/Images/dining1.jpg',
  },
  {
    id: 'c4',
    title: 'Workspace',
    blurb: 'Focused, comfortable desks & chairs',
    img: '/Images/workspace2.jpg',
  },
]

const testimonials = [
  {
    name: 'Liya A.',
    quote:
      'The sofa arrived in perfect condition — buttery fabric and surprisingly sturdy. My living room looks curated now!',
  },
  {
    name: 'Samuel M.',
    quote:
      'Fast delivery and thoughtful packaging. The coffee table is a statement without shouting.',
  },
  {
    name: 'Hannah T.',
    quote: 'Minimal assembly, maximum vibe. Highly recommend.',
  },
]

const money = (n: number) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
  }).format(n)

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className='inline-flex items-center rounded-full bg-emerald-600/10 px-2 py-0.5 text-xs font-medium text-emerald-600 ring-1 ring-inset ring-emerald-600/20'>
    {children}
  </span>
)

const Star = ({ filled }: { filled?: boolean }) => (
  <svg
    viewBox='0 0 24 24'
    className={`h-4 w-4 ${filled ? 'fill-yellow-500' : 'fill-gray-300'}`}
  >
    <path d='M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.402 8.168L12 18.896l-7.336 3.868 1.402-8.168L.132 9.21l8.2-1.192z' />
  </svg>
)

const Rating = ({ value }: { value: number }) => {
  const stars = Math.round(value)
  return (
    <div className='flex items-center gap-1'>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} filled={i < stars} />
      ))}
      <span className='ml-1 text-xs text-gray-500'>{value.toFixed(1)}</span>
    </div>
  )
}

const Section = ({
  id,
  title,
  children,
  subtitle,
}: {
  id?: string
  title: string
  subtitle?: string
  children: React.ReactNode
}) => (
  <section id={id} className='mx-auto w-full max-w-7xl px-4 py-10 sm:py-14'>
    <div className='mb-6 flex items-end justify-between'>
      <div>
        <h2 className='text-xl font-semibold tracking-tight sm:text-2xl'>
          {title}
        </h2>
        {subtitle && <p className='mt-1 text-sm text-gray-500'>{subtitle}</p>}
      </div>
      <a
        href='#top'
        className='hidden text-sm text-emerald-700 hover:underline sm:inline'
      >
        Back to top
      </a>
    </div>
    {children}
  </section>
)

export default function Page() {
  const [query, setQuery] = useState('')
  const [roomFilter, setRoomFilter] = useState<'All' | string>('All')

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.color.toLowerCase().includes(query.toLowerCase())
      const matchesRoom =
        roomFilter === 'All' ? true : p.roomCategory === roomFilter
      return matchesQuery && matchesRoom
    })
  }, [query, roomFilter])

  const rooms = [
    'All',
    ...Array.from(new Set(PRODUCTS.map((p) => p.roomCategory))),
  ]

  return (
    <div className='min-h-dvh bg-white text-gray-900' id='top'>
      {/* Header */}
      <header className='sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
        <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3'>
          <div className='flex items-center gap-3'>
            <div className='inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm'>
              FH
            </div>
            <div className='leading-tight'>
              <p className='text-sm font-semibold'>Furniture House</p>
              <p className='text-xs text-gray-500'>Modern • Minimal • Cozy</p>
            </div>
          </div>
          <nav className='hidden items-center gap-6 text-sm sm:flex'>
            <a href='#collection' className='hover:text-emerald-700'>
              Collection
            </a>
            <a href='#categories' className='hover:text-emerald-700'>
              Categories
            </a>
            <a href='#about' className='hover:text-emerald-700'>
              About
            </a>
            <a href='#contact' className='hover:text-emerald-700'>
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className='relative isolate'>
        <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.06),rgba(255,255,255,0))]' />
        <div className='mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-10 sm:grid-cols-2 sm:py-16'>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='text-3xl font-semibold tracking-tight sm:text-4xl'
            >
              Elevate your home with warm minimalism
            </motion.h1>
            <p className='mt-3 max-w-prose text-sm text-gray-600 sm:text-base'>
              Curated furniture crafted from sustainable woods and soft, durable
              fabrics. Designed to be loved longer.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='overflow-hidden rounded-3xl border border-gray-100 shadow-sm'
          >
            <img
              alt='Hero furniture'
              className='h-full w-full object-cover'
              src='/Images/top.webp'
            />
          </motion.div>
        </div>
      </section>

      {/* Collection */}
      <Section
        id='collection'
        title='Our Collection'
        subtitle='Explore furniture pieces categorized by room'
      >
        <div className='mb-4 flex flex-col gap-3 sm:flex-row sm:items-center'>
          <div className='relative w-full sm:max-w-xs'>
            <input
              className='w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none ring-emerald-600/20 placeholder:text-gray-400 focus:ring-2'
              placeholder='Search products…'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400'>
              ⌕
            </div>
          </div>

          <div className='flex gap-2 overflow-auto py-1'>
            {rooms.map((r) => (
              <button
                key={r}
                onClick={() => setRoomFilter(r)}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-sm ${
                  roomFilter === r
                    ? 'bg-emerald-600 text-white'
                    : 'border border-gray-200 text-gray-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4'>
          {filtered.map((p, idx) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className='group rounded-2xl border border-gray-100 bg-white shadow-sm ring-1 ring-transparent transition hover:ring-emerald-600/30'
            >
              <div className='relative aspect-[4/3] overflow-hidden rounded-2xl rounded-b-none'>
                <img
                  alt={p.name}
                  src={p.img}
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <div className='absolute left-2 top-2 flex gap-1'>
                  <Badge>{p.badge}</Badge>
                </div>
              </div>
              <div className='space-y-2 p-3'>
                <div className='flex items-start justify-between gap-2'>
                  <div>
                    <p className='text-sm font-medium'>{p.name}</p>
                    <p className='text-xs text-gray-500'>
                      {p.roomCategory} • {p.color}
                    </p>
                  </div>
                  <Rating value={p.rating} />
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-sm font-semibold'>
                    {money(p.price)}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className='mt-6 text-sm text-gray-500'>
            No products match “{query}”. Try a different term or choose another
            room.
          </p>
        )}
      </Section>

      {/* Categories scroller */}
      <Section
        id='categories'
        title='Shop by Room'
        subtitle='Find furniture tailored to each space'
      >
        <div className='-mx-4 overflow-x-auto px-4'>
          <div className='flex snap-x snap-mandatory gap-4'>
            {CATEGORIES.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className='group relative inline-flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm'
              >
                <div className='relative aspect-[5/4] overflow-hidden'>
                  <img
                    src={c.img}
                    alt={c.title}
                    className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                  <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent' />
                  <div className='absolute bottom-3 left-3 right-3 text-white'>
                    <p className='text-lg font-semibold drop-shadow'>
                      {c.title}
                    </p>
                    <p className='text-xs opacity-90 drop-shadow'>{c.blurb}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* About */}
      <Section
        id='about'
        title='We design for calm homes'
        subtitle='Thoughtful details. Tactile materials. Honest pricing.'
      >
        <div className='grid grid-cols-1 items-center gap-6 sm:grid-cols-2'>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className='overflow-hidden rounded-3xl border border-gray-100 shadow-sm'
          >
            <img
              alt='Studio'
              src='/Images/furnished.webp'
              className='h-full w-full object-cover'
            />
          </motion.div>
          <div className='space-y-4'>
            <p className='text-sm text-gray-600'>
              Furniture House is a design-led studio balancing warm minimalism
              with everyday comfort. We reduce visual noise so your space feels
              calm and intentional.
            </p>
            <ul className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              {[
                'Solid joinery',
                'Responsibly sourced',
                'Stain-resistant fabrics',
                'Modular pieces',
              ].map((k) => (
                <li key={k} className='flex items-center gap-2 text-sm'>
                  <span className='inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white'>
                    ✓
                  </span>
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section
        title='What customers say'
        subtitle='Real reviews from our community'
      >
        <div className='-mx-4 overflow-x-auto px-4'>
          <div className='flex gap-4'>
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className='w-80 shrink-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm'
              >
                <p className='text-sm text-gray-700'>“{t.quote}”</p>
                <footer className='mt-3 text-xs font-medium text-gray-500'>
                  — {t.name}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact / Address */}
      <Section
        id='contact'
        title='Visit or contact us'
        subtitle='We keep it simple—direct contacts and address'
      >
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          {[
            ['Telegram', 't.me/yourstore'],
            ['WhatsApp', '+251 90 000 0000'],
            ['Email', 'hello@yourstore.com'],
          ].map(([k, v]) => (
            <div
              key={k}
              className='rounded-2xl border border-gray-100 bg-white p-4 shadow-sm'
            >
              <p className='text-sm font-semibold'>{k}</p>
              <p className='text-sm text-gray-600'>{v}</p>
            </div>
          ))}
        </div>

        <div className='mt-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm'>
          <p className='text-sm font-semibold'>Showroom / Workshop</p>
          <p className='text-sm text-gray-600'>Bole, Addis Ababa, Ethiopia</p>
          <p className='text-sm text-gray-600'>Mon–Fri • 9:00 — 18:00</p>
        </div>
      </Section>

      {/* Footer */}
      <footer className='border-t border-gray-100'>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row'>
          <p className='text-xs text-gray-500'>
            © {new Date().getFullYear()} Furniture House. All rights reserved.
          </p>
          <div className='flex items-center gap-4 text-xs'>
            <a href='#about' className='text-gray-500 hover:text-gray-900'>
              About
            </a>
            <a href='#contact' className='text-gray-500 hover:text-gray-900'>
              Contact
            </a>
            <a href='#top' className='text-gray-500 hover:text-gray-900'>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
