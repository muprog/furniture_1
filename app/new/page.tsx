'use client'

import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

// ————————————————————————————————————————————
// Modern Furniture House – Single Page (Next.js app/page.tsx)
// Mobile‑first, product‑forward landing with smooth sections
// Uses TailwindCSS utility classes and framer‑motion for micro‑interactions
// ————————————————————————————————————————————

// Demo product data (swap with your DB / API later)
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Nordi Lounge Chair',
    price: 189.99,
    badge: 'New',
    rating: 4.7,
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
    color: 'Walnut / Linen',
  },
  {
    id: 'p2',
    name: 'Aster Modular Sofa',
    price: 899.0,
    badge: 'Bestseller',
    rating: 4.9,
    img: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop',
    color: 'Fog Grey',
  },
  {
    id: 'p3',
    name: 'Solace Coffee Table',
    price: 219.5,
    badge: 'Limited',
    rating: 4.5,
    img: 'https://images.unsplash.com/photo-1567016548199-635fdf4a4bd8?q=80&w=1600&auto=format&fit=crop',
    color: 'Ash Oak',
  },
  {
    id: 'p4',
    name: 'Arc Floor Lamp',
    price: 129.99,
    badge: 'Hot',
    rating: 4.6,
    img: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1600&auto=format&fit=crop',
    color: 'Matte Black',
  },
  {
    id: 'p5',
    name: 'Muse Bookshelf',
    price: 349.0,
    badge: 'Eco',
    rating: 4.4,
    img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop',
    color: 'Natural Oak',
  },
  {
    id: 'p6',
    name: 'Dune Dining Set',
    price: 1199.0,
    badge: 'Bundle',
    rating: 4.8,
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop',
    color: 'Birch / Cream',
  },
]

const CATEGORIES = [
  {
    id: 'c1',
    title: 'Living Room',
    blurb: 'Relaxed silhouettes & soft textures',
    img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c2',
    title: 'Bedroom',
    blurb: 'Calming palettes for deeper sleep',
    img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c3',
    title: 'Workspace',
    blurb: 'Ergonomic forms meet style',
    img: 'https://images.unsplash.com/photo-1481887328591-3e277f9473dc?q=80&w=1600&auto=format&fit=crop',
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
    quote:
      'Minimal assembly, maximum vibe. Customer service was on point, too.',
  },
]

// Utility: currency
const money = (n: number) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
  }).format(n)

// Sub‑components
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
  const filtered = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  )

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
          <div className='flex items-center gap-2'>
            <button className='rounded-xl border border-gray-200 px-3 py-1.5 text-sm hover:border-emerald-600 hover:text-emerald-700'>
              Sign in
            </button>
            <button className='hidden rounded-xl bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 sm:inline'>
              Shop now
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className='relative isolate'>
        <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),rgba(255,255,255,0))]' />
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
            <div className='mt-5 flex flex-col gap-2 sm:flex-row'>
              <a
                href='#collection'
                className='inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700'
              >
                Browse collection
              </a>
              <a
                href='#categories'
                className='inline-flex items-center justify-center rounded-xl border border-gray-200 px-4 py-2 text-sm hover:border-emerald-600 hover:text-emerald-700'
              >
                Explore categories
              </a>
            </div>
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
              src='https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1800&auto=format&fit=crop'
            />
          </motion.div>
        </div>
      </section>

      {/* Search + Product grid */}
      <Section
        id='collection'
        title='New & noteworthy'
        subtitle='Mobile‑first grid that spotlights products'
      >
        <div className='mb-4 flex items-center gap-3'>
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
          <button className='hidden rounded-xl border border-gray-200 px-3 py-2 text-sm hover:border-emerald-600 hover:text-emerald-700 sm:inline'>
            Filters
          </button>
        </div>

        <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4'>
          {filtered.map((p, idx) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className='group rounded-2xl border border-gray-100 bg-white shadow-sm ring-1 ring-transparent transition focus-within:ring-emerald-600/30 hover:ring-emerald-600/30'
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
                    <p className='text-xs text-gray-500'>{p.color}</p>
                  </div>
                  <Rating value={p.rating} />
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-sm font-semibold'>
                    {money(p.price)}
                  </span>
                  <button className='rounded-xl bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-gray-800'>
                    Add to cart
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className='mt-6 text-sm text-gray-500'>
            No products match “{query}”. Try a different term.
          </p>
        )}
      </Section>

      {/* Horizontal categories scroller */}
      <Section
        id='categories'
        title='Shop by category'
        subtitle='Swipe sideways on mobile'
      >
        <div className='-mx-4 overflow-x-auto px-4'>
          <div className='flex snap-x snap-mandatory gap-4'>
            {CATEGORIES.map((c, i) => (
              <motion.a
                key={c.id}
                href='#collection'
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
                <div className='flex items-center justify-between p-3'>
                  <span className='text-sm text-gray-600'>Explore</span>
                  <span className='rounded-full bg-gray-900 px-3 py-1 text-xs font-medium text-white'>
                    View
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </Section>

      {/* USP / Feature strip */}
      <div className='border-y border-gray-100 bg-gray-50'>
        <div className='mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-3'>
          {[
            ['Sustainable woods', 'FSC‑certified materials only'],
            ['2‑year warranty', 'Repairs & spare parts'],
            ['Fast delivery', '3–5 business days'],
          ].map(([title, text], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className='rounded-2xl bg-white p-4 text-center shadow-sm'
            >
              <p className='text-sm font-semibold'>{title}</p>
              <p className='text-xs text-gray-500'>{text}</p>
            </motion.div>
          ))}
        </div>
      </div>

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
              src='https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1800&auto=format&fit=crop'
              className='h-full w-full object-cover'
            />
          </motion.div>
          <div className='space-y-4'>
            <p className='text-sm text-gray-600'>
              Furniture House is a design‑led studio balancing warm minimalism
              with everyday comfort. We reduce visual noise so your space feels
              calm and intentional.
            </p>
            <ul className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              {[
                'Solid joinery',
                'Responsibly sourced',
                'Stain‑resistant fabrics',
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

      {/* Contact */}
      <Section
        id='contact'
        title='Get in touch'
        subtitle='We keep it simple—no forms, just direct contacts'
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
