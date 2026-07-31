'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="border border-charcoal/10 p-10 text-center">
        <h3 className="font-serif text-2xl text-charcoal mb-3">Thank You</h3>
        <p className="text-charcoal/60">
          We have received your message and will be in touch shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Name</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Email</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Message</label>
        <textarea
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"
        />
      </div>
      <button
        type="submit"
        className="bg-charcoal text-ivory px-8 py-4 text-sm uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-colors"
      >
        Send Message
      </button>
    </form>
  )
}