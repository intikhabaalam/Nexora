import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  Twitter,
  Youtube,
  Sparkles,
} from 'lucide-react'

const footerLinks = {
  quick: [
    { label: 'Events', path: '/events' },
    { label: 'My Tickets', path: '/my-tickets' },
    { label: 'AI Chat', path: '/ai-chat' },
    { label: 'Profile', path: '/profile' },
  ],

  company: [
    'About Us',
    'Careers',
    'Blog',
    'Privacy Policy',
    'Terms of Service',
  ],
}

const socialLinks = [
  {
    icon: Instagram,
    href: '#',
    label: 'Instagram',
  },

  {
    icon: Twitter,
    href: '#',
    label: 'Twitter',
  },

  {
    icon: Youtube,
    href: '#',
    label: 'Youtube',
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030712] text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-10%] top-[-10%] h-[350px] w-[350px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:26px_26px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16">

        {/* TOP GRID */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>

            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 font-['Syne'] text-3xl font-black"
            >

              <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                ●
              </span>

              <span className="text-white">
                Nexora
              </span>

            </Link>

            <p className="mb-6 text-sm leading-relaxed text-zinc-400">
              AI-powered event discovery platform helping you find concerts,
              workshops, comedy nights, sports events, and unforgettable
              experiences tailored to your vibe.
            </p>

            <div className="flex gap-4">

              {socialLinks.map((item, i) => {
                const Icon = item.icon

                return (
                  <motion.a
                    key={i}
                    href={item.href}
                    aria-label={item.label}
                    whileHover={{
                      scale: 1.12,
                      y: -2,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                  >

                    <Icon className="h-5 w-5" />

                  </motion.a>
                )
              })}

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h4 className="mb-5 font-['Syne'] text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h4>

            <div className="flex flex-col gap-4">

              {footerLinks.quick.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex items-center gap-2 text-sm text-zinc-400 transition-all duration-300 hover:text-cyan-300"
                >

                  <Sparkles className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />

                  {item.label}

                </Link>
              ))}

            </div>

          </div>

          {/* COMPANY */}
          <div>

            <h4 className="mb-5 font-['Syne'] text-sm font-bold uppercase tracking-[0.2em] text-white">
              Company
            </h4>

            <div className="flex flex-col gap-4">

              {footerLinks.company.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-zinc-400 transition-all duration-300 hover:translate-x-1 hover:text-cyan-300"
                >
                  {item}
                </a>
              ))}

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h4 className="mb-5 font-['Syne'] text-sm font-bold uppercase tracking-[0.2em] text-white">
              Contact
            </h4>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                  <MapPin className="h-4 w-4" />

                </div>

                <div>

                  <p className="text-sm font-medium text-white">
                    Location
                  </p>

                  <p className="text-sm text-zinc-400">
                    Connaught Place, New Delhi, India
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                  <Mail className="h-4 w-4" />

                </div>

                <div>

                  <p className="text-sm font-medium text-white">
                    Email
                  </p>

                  <p className="text-sm text-zinc-400">
                    hello@nexora.in
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                  <Phone className="h-4 w-4" />

                </div>

                <div>

                  <p className="text-sm font-medium text-white">
                    Phone
                  </p>

                  <p className="text-sm text-zinc-400">
                    +91 11 2345 6789
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">

          <p className="text-xs tracking-wide text-zinc-500">
            © 2026 Nexora. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs tracking-wide text-zinc-500">

            <span>Built with</span>

            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              ♥
            </span>

            <span>for event lovers</span>

          </div>

        </div>

      </div>

    </footer>
  )
}