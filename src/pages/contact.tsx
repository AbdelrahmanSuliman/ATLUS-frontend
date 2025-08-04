'use client'

import NavBar from '../components/navbar'
import Footer from '../components/footer'
import FadeInWrapper from '../components/fadeInWrapper'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Message sent!')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <NavBar isHidden={true} />
      <div className='md:h-22 h-0 z-0' />
      <div className='w-full min-w-full min-h-screen bg-(--background-color) font-(family-name:--font) p-4 md:p-10 flex flex-col items-center z-0'>
        <FadeInWrapper>
          <h1 className='text-6xl font-thin mb-6 text-center'>Get in Touch</h1>
        <p className='text-xl mb-10 text-center max-w-2xl'>
          Have a question about your order, our collections, or just want to say&nbsp;hi? Fill out the form below and we will get back to you shortly.
        </p>
        </FadeInWrapper>

        <FadeInWrapper duration={0.8}>
          <form
            onSubmit={handleSubmit}
            className='md:w-150 max-w-2xl bg-gray-50 shadow-xl rounded-2xl p-8 border border-gray-200 flex flex-col gap-6'
          >
            <div className='flex flex-col'>
              <label htmlFor='name' className='text-lg font-medium mb-1'>
                Name
              </label>
              <input
                id='name'
                name='name'
                type='text'
                value={form.name}
                onChange={handleChange}
                required
                className='p-3 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400'
              />
            </div>

            <div className='flex flex-col'>
              <label htmlFor='email' className='text-lg font-medium mb-1'>
                Email
              </label>
              <input
                id='email'
                name='email'
                type='email'
                value={form.email}
                onChange={handleChange}
                required
                className='p-3 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400'
              />
            </div>

            <div className='flex flex-col'>
              <label htmlFor='subject' className='text-lg font-medium mb-1'>
                Subject
              </label>
              <input
                id='subject'
                name='subject'
                type='text'
                value={form.subject}
                onChange={handleChange}
                className='p-3 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400'
              />
            </div>

            <div className='flex flex-col'>
              <label htmlFor='message' className='text-lg font-medium mb-1'>
                Message
              </label>
              <textarea
                id='message'
                name='message'
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                className='p-3 border rounded-lg bg-white shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400'
              />
            </div>

            <button
              type='submit'
              className='mt-4 py-3 px-6 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-xl transition duration-300 shadow-md self-start'
            >
              Send Message
            </button>
          </form>
        </FadeInWrapper>
      </div>
      <Footer />
    </>
  )
}
