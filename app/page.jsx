import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturesSection />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19A8 8 0 103 11a8 8 0 008 8z" />
        </svg>
      ),
      title: 'Check Availability',
      desc: 'Search medicines by name or category and instantly see real-time stock availability before visiting the campus pharmacy.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      title: 'Request Restock',
      desc: 'If your medicine is out of stock, submit a restock request directly from the portal. Track its status in real-time.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: 'Track Pickup',
      desc: 'Get notified when your medicine is ready. See your pickup code, location, and pharmacy hours all in one place.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-orange-600 text-xs font-bold tracking-widest uppercase bg-orange-50 px-4 py-2 rounded-full mb-4 border border-orange-100">
            Features
          </div>
          <h2 className="section-title">Everything You Need Before<br />Visiting the Pharmacy</h2>
          <div className="flex justify-center mt-3 mb-6">
            <span className="block w-12 h-1 bg-orange-500 rounded-full"></span>
          </div>
          <p className="section-subtitle">Save time, reduce frustration, and always be prepared with Pharmacy Pulse.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="card p-8 hover:shadow-cardHover transition-all duration-200 hover:-translate-y-1 group">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center mb-5 shadow-orange group-hover:scale-110 transition-transform duration-200">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { num: '01', title: 'Search Medicine', desc: 'Enter the medicine name or browse by category in the student portal.' },
    { num: '02', title: 'Check Availability', desc: 'Instantly see stock levels — Available, Low Stock, or Unavailable.' },
    { num: '03', title: 'Request Restock', desc: 'If unavailable, submit a quick restock request with your details.' },
    { num: '04', title: 'Get Pickup Status', desc: 'Receive a pickup code when your medicine is ready to collect.' },
    { num: '05', title: 'Collect Medicine', desc: 'Walk to Block A with your pickup code and collect your medicine.' },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-orange-600 text-xs font-bold tracking-widest uppercase bg-orange-50 px-4 py-2 rounded-full mb-4 border border-orange-100">
            How It Works
          </div>
          <h2 className="section-title">5 Simple Steps</h2>
          <div className="flex justify-center mt-3 mb-6">
            <span className="block w-12 h-1 bg-orange-500 rounded-full"></span>
          </div>
          <p className="section-subtitle">From search to pickup, the whole process is streamlined for LPU students.</p>
        </div>

        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-orange-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-white border-4 border-orange-200 flex flex-col items-center justify-center shadow-card mb-4 hover:border-orange-500 hover:shadow-orange transition-all duration-200 group">
                  <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">{step.num}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="text-orange-100 text-sm font-bold uppercase tracking-widest mb-4">LPU Student Health Services</div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Ready to Check the Pharmacy?
        </h2>
        <p className="text-orange-100 text-lg mb-10 max-w-xl mx-auto">
          No more walking to campus pharmacy for nothing. Check availability right from your hostel room.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/login" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-all duration-200 shadow-lg text-base">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19A8 8 0 103 11a8 8 0 008 8z" />
            </svg>
            Find Medicine Now
          </Link>
          <Link href="/staff" className="inline-flex items-center gap-2 px-8 py-4 bg-orange-700 text-white font-bold rounded-xl hover:bg-orange-800 transition-all duration-200 text-base">
            Staff Dashboard
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
