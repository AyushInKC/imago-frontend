import React from 'react'
import { Link } from 'react-router-dom'
import mockup from '../assets/logo.png'

const features = [
  {
    title: 'Background Removal',
    desc: 'Auto-remove backgrounds with AI precision.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v6a4 4 0 004 4h10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 17V11a4 4 0 00-4-4H7" />
      </svg>
    ),
  },
  {
    title: 'Compression',
    desc: 'Lossless & lossy compression tuned for images.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12h18" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v18" />
      </svg>
    ),
  },
  {
    title: 'Filters',
    desc: 'Apply pro-grade filters and adjustments.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 12h4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 18h10" />
      </svg>
    ),
  },
  {
    title: 'Conversion',
    desc: 'Convert between popular formats instantly.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7l4-4 4 4M16 17l-4 4-4-4" />
      </svg>
    ),
  },
  {
    title: 'Upload Preview',
    desc: 'See results before you download.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l5-9 5 9" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v6" />
      </svg>
    ),
  },
]

const developers = [
  {
    name: "Ayush Singh",
    role: "FullStack Developer",
    bio: "ReactJs ,Spring Boot, DevOps, microservices & scalable systems.",
    github: "https://github.com/ayushinkc",
    linkedin: "https://linkedin.com/in/ayushinkc",
    twitter: "#"
  }
]

export default function Home() {
  return (
    <>
      <main>
        {/* HERO */}
        <header className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col-reverse md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 transition-all duration-500">
                IMAGO — AI-driven image processing
                <span className="block text-blue-700 font-bold mt-2">for teams & creators</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed mb-8 transition-all duration-500">
                Remove backgrounds, compress, convert and enhance images using fast, secure AI pipelines.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/to-upload"
                  className="inline-flex items-center justify-center px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Upload Image
                </Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl bg-white border border-gray-100 flex items-center justify-center p-4 transition-all duration-500 hover:shadow-3xl">
                <img src={mockup} alt="IMAGO mockup" className="w-full h-auto rounded-xl object-cover transition-transform duration-500 hover:scale-105" />
              </div>
            </div>
          </div>
        </header>

        {/* ABOUT SECTION */}
        <section id="about" className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 transition-all duration-500">About FourAm</h2>
            <p className="text-lg text-gray-600 max-w-2xl mb-6 transition-all duration-500">
              FourAm is a modern platform built to simplify digital workflows and empower teams with fast, reliable, and intuitive solutions. We focus on creating seamless user experiences, scalable architectures, and tools that help individuals and businesses work smarter, not harder.
            </p>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Features</h3>
            <p className="mt-2 text-gray-500 max-w-2xl mb-8">Powerful tools built with speed, privacy and simplicity in mind.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {features.map((f) => (
                <article
                  key={f.title}
                  className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-start group"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 transition-all duration-300 group-hover:bg-blue-100">
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{f.title}</h4>
                      <p className="mt-2 text-gray-500 text-sm">{f.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MEET THE DEVELOPERS */}
        <section id="team" className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Meet the Developers</h3>
            <p className="mt-2 text-gray-500 max-w-2xl mb-8">A small team building reliable, scalable image tools.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {developers.map((d) => (
                <div
                  key={d.name}
                  className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-start group"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-lg transition-all duration-300 group-hover:scale-105">
                      {d.name.split(' ').map(n => n[0]).slice(0,2).join('')}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{d.name}</h4>
                      <div className="text-sm text-blue-600">{d.role}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-gray-600 text-sm">{d.bio}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <a href={d.github} className="text-gray-500 hover:text-gray-900 transition-colors duration-200" aria-label={`${d.name} github`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.93 5.3.93 11.6c0 4.77 3.1 8.83 7.39 10.26.54.1.74-.24.74-.53 0-.26-.01-1-.02-1.96-3 .65-3.64-1.45-3.64-1.45-.49-1.24-1.2-1.57-1.2-1.57-.98-.67.08-.66.08-.66 1.08.08 1.65 1.1 1.65 1.1.96 1.64 2.5 1.17 3.11.9.1-.7.38-1.17.69-1.44-2.4-.27-4.93-1.2-4.93-5.33 0-1.18.42-2.14 1.11-2.9-.11-.27-.48-1.36.11-2.84 0 0 .9-.29 2.95 1.1a10.2 10.2 0 012.68-.36c.91 0 1.83.12 2.68.36 2.05-1.4 2.95-1.1 2.95-1.1.59 1.49.22 2.58.11 2.84.69.76 1.11 1.72 1.11 2.9 0 4.14-2.53 5.06-4.94 5.32.39.34.73 1.02.73 2.05 0 1.48-.01 2.67-.01 3.03 0 .29.19.64.75.53C20 20.43 23.1 16.37 23.1 11.6 23.1 5.3 18.27.5 12 .5z" /></svg>
                    </a>
                    <a href={d.linkedin} className="text-gray-500 hover:text-gray-900 transition-colors duration-200" aria-label={`${d.name} linkedin`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 11.001 5.001A2.5 2.5 0 014.98 3.5zM3 8.98h4v12H3v-12zM9 8.98h3.79v1.67h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.66 4.78 6.12v6.27H18v-5.56c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.13 1.44-2.13 2.94v5.65H9v-12z" /></svg>
                    </a>
                    <a href={d.twitter} className="text-gray-500 hover:text-gray-900 transition-colors duration-200" aria-label={`${d.name} twitter`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 4.56c-.8.35-1.66.58-2.56.69.92-.56 1.63-1.45 1.96-2.5-.86.52-1.8.9-2.8 1.1A4.15 4.15 0 0016.5 3c-2.3 0-4.17 1.86-4.17 4.15 0 .33.03.65.1.95C8.28 8 5.11 6.13 3 3.3c-.36.62-.56 1.33-.56 2.09 0 1.44.73 2.71 1.84 3.46-.68-.02-1.32-.21-1.88-.52v.05c0 2.02 1.44 3.7 3.35 4.08-.35.1-.73.16-1.12.16-.27 0-.53-.03-.78-.07.53 1.64 2.06 2.84 3.88 2.88A8.33 8.33 0 012 19.54a11.74 11.74 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68l-.01-.53c.8-.57 1.5-1.28 2.05-2.09z" /></svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 transition-all duration-500">Contact Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mb-6 transition-all duration-500">
              Have questions, feedback, or need support? Reach out to our team and we'll get back to you as soon as possible.
            </p>
            <div className="flex flex-col gap-2 items-center">
              <a href="mailto:support@fouram.com" className="text-blue-600 font-semibold hover:underline transition-all duration-200">support@fouram.com</a>
              <span className="text-gray-500">or connect on <a href="https://linkedin.com/in/ayushinkc" className="text-blue-600 hover:underline transition-all duration-200">LinkedIn</a></span>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <span>
            &copy; {new Date().getFullYear()} IMAGO. All rights reserved.
          </span>
          <span>
            Built by Ayush Singh &mdash; <a href="https://github.com/ayushinkc" className="text-blue-600 hover:underline transition-all duration-200">GitHub</a>
          </span>
        </div>
      </footer>
    </>
  )
}
