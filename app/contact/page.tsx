'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle
} from 'lucide-react'

export default function ContactPage() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {

    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    try {

      setLoading(true)

      const response =
      await fetch('/api/contact', {

        method:'POST',

        headers:{
          'Content-Type':'application/json'
        },

        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          description: formData.message
        })

      })

      const data =
      await response.json()

      if(!response.ok){

        throw new Error(
          data.message ||
          'Failed sending message'
        )
      }

      setSubmitted(true)

      setFormData({
        name:'',
        email:'',
        phone:'',
        subject:'',
        message:''
      })

      setTimeout(
        ()=>setSubmitted(false),
        5000
      )

    }

    catch(error){

      console.log(error)

      alert(
        'Failed to send message'
      )

    }

    finally{

      setLoading(false)

    }
  }

  return (
    <>

      {/* Hero Section */}

      <section className="bg-gradient-to-br from-[#1a3a52] via-[#1e4462] to-[#162d3f] text-white py-16 md:py-24">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="space-y-6">

            <h1 className="text-5xl md:text-6xl font-bold">

              Get In Touch

            </h1>

            <p className="text-xl text-white/90 max-w-2xl">

              Have questions about our services?
              We'd love to hear from you.
              Send us a message and we'll
              respond as soon as possible.

            </p>

          </div>

        </div>

      </section>


      {/* Main */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">


            {/* Contact Info */}

            <div className="space-y-6">

              <div>

                <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">

                  Contact Information

                </h2>

                <p className="text-[#2d5a7b]">

                  Get in touch with us through any
                  of these channels. We are here
                  to help with your industrial
                  solutions needs.

                </p>

              </div>


              <Card className="p-6 hover:shadow-md transition">

                <div className="flex gap-4">

                  <div className="w-12 h-12 rounded-full bg-[#1a3a52]/10 flex items-center justify-center">

                    <Mail className="w-6 h-6 text-[#1a3a52]"/>

                  </div>

                  <div>

                    <h3 className="font-semibold text-[#1a3a52]">

                      Email

                    </h3>

                    <a
                      href="mailto:info@skillbridge.com"
                      className="text-[#2d5a7b] hover:text-[#1a3a52]"
                    >

                      info@skillbridge.com

                    </a>

                  </div>

                </div>

              </Card>


              <Card className="p-6 hover:shadow-md transition">

                <div className="flex gap-4">

                  <div className="w-12 h-12 rounded-full bg-[#1a3a52]/10 flex items-center justify-center">

                    <Phone className="w-6 h-6 text-[#1a3a52]"/>

                  </div>

                  <div>

                    <h3 className="font-semibold text-[#1a3a52]">

                      Phone

                    </h3>

                    <p className="text-[#2d5a7b]">

                      +91-XXXXXXXXXX

                    </p>

                  </div>

                </div>

              </Card>


              <Card className="p-6 hover:shadow-md transition">

                <div className="flex gap-4">

                  <div className="w-12 h-12 rounded-full bg-[#1a3a52]/10 flex items-center justify-center">

                    <MapPin className="w-6 h-6 text-[#1a3a52]"/>

                  </div>

                  <div>

                    <h3 className="font-semibold text-[#1a3a52]">

                      Address

                    </h3>

                    <p className="text-sm text-[#2d5a7b]">

                      Industrial Solutions Hub
                      <br/>
                      City, Country
                      <br/>
                      Postal Code

                    </p>

                  </div>

                </div>

              </Card>


              <Card className="p-6 bg-[#1a3a52]/5 border border-[#1a3a52]/20">

                <h3 className="font-semibold text-[#1a3a52] mb-3">

                  Business Hours

                </h3>

                <div className="space-y-2 text-sm text-[#2d5a7b]">

                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>

                </div>

              </Card>

            </div>


            {/* Form */}

            <div className="lg:col-span-2">

              <Card className="p-8">

                <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">

                  Send us a Message

                </h2>

                {submitted ? (

                  <div className="flex flex-col items-center py-12 space-y-4">

                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">

                      <CheckCircle
                        className="w-8 h-8 text-green-600"
                      />

                    </div>

                    <h3 className="text-2xl font-bold text-[#1a3a52]">

                      Thank You!

                    </h3>

                    <p className="text-[#2d5a7b] text-center">

                      Your message has been sent successfully.

                    </p>

                  </div>

                ) : (

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    <div className="grid md:grid-cols-2 gap-6">

                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="text-[#1a3a52] placeholder:text-gray-300"
                      />

                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="text-[#1a3a52] placeholder:text-gray-300"
                      />

                    </div>

                    <div className="grid md:grid-cols-2 gap-6">

                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="text-[#1a3a52] placeholder:text-gray-300"
                      />

                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Inquiry subject"
                        required
                        className="text-[#1a3a52] placeholder:text-gray-300"
                      />

                    </div>

                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                      rows={6}
                      required
                      className="resize-none text-[#1a3a52] placeholder:text-gray-300"
                    />

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-[#1a3a52] hover:bg-[#254f6d] text-white"
                    >

                      {loading ? (
                        <>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send
                            size={18}
                            className="ml-2 text-white"
                          />
                        </>
                      )}

                    </Button>

                  </form>

                )}

              </Card>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="py-20 bg-[#1a3a52] text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h2 className="text-4xl font-bold mb-4">

            Let's Work Together

          </h2>

          <p className="text-xl text-white/90 max-w-2xl mx-auto">

            Whether you need industrial training,
            manufacturing excellence programs,
            or workforce solutions, we are here
            to help you succeed.

          </p>

        </div>

      </section>

    </>
  )
}