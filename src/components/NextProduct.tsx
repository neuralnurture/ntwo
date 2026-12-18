'use client'

import { useState } from 'react'

// Stealth product: keep copy abstract until launch.
const pillars = [
  {
    icon: '🛰️',
    title: 'Built for agentic threats',
    description: 'Designed around attacks that plan, adapt and act on their own, not only the scripted ones of the past.'
  },
  {
    icon: '🛡️',
    title: 'Beyond model-side safeguards',
    description: 'AI providers keep improving misuse detection, but determined actors find ways around it. Defense has to live in your infrastructure too.'
  },
  {
    icon: '🏛️',
    title: 'Enterprise & public infrastructure',
    description: 'For the private and public systems that matter most as AI-driven attacks become faster and more frequent.'
  }
]

export default function NextProduct() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const formspreeWaitlistEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_WAITLIST || 'https://formspree.io/f/xwpwqaqo'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      const formData = new FormData()
      formData.append('email', email)
      formData.append('source', 'agentic-security-waitlist')

      const response = await fetch(formspreeWaitlistEndpoint, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('Something went wrong. Please try again later.')
      // eslint-disable-next-line no-console
      console.error('Waitlist submission error:', err)
    }
  }

  return (
    <section id="stealth" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-black text-gray-900 text-center mb-4">What We&apos;re Building Next</h2>
        <p className="text-xl text-gray-600 text-center mb-12">Tiaris is live. Our next product is in stealth.</p>

        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 border border-blue-200 rounded-2xl p-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-5xl text-white mx-auto mb-6 shadow-lg">
              🛡️
            </div>

            <h3 className="text-3xl font-black text-gray-900 mb-4">Defending Infrastructure in the Age of Autonomous AI</h3>

            <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto">
              Every powerful new technology is picked up early by people who mean harm, and AI agents are no exception.
              As agentic tools grow more capable, so do the attacks they can automate against enterprise and public
              systems. We&apos;re building a platform to help organizations defend against them.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="bg-white border border-blue-200 rounded-xl p-6">
                  <div className="text-3xl mb-3" aria-hidden="true">{pillar.icon}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{pillar.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

            {submitted ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg max-w-md mx-auto mb-6">
                Thanks, you&apos;re on the list. We&apos;ll reach out as we open early access.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  required
                  className="flex-1 px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  Join Waitlist
                </button>
              </form>
            )}

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-3 rounded-lg max-w-md mx-auto mb-6">
                {error}
              </div>
            )}

            <p className="text-sm text-gray-600">
              Leading security for an enterprise or public-sector team?{' '}
              <a href="#contact" className="text-blue-600 font-semibold hover:underline">Get in touch</a> for early access.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
