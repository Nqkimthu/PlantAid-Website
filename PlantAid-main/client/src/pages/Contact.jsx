import { useState } from "react"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from "lucide-react"

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    function handleChange(e) {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false)
            setSubmitted(true)
            setFormData({ name: '', email: '', subject: '', message: '' })
        }, 1500)
    }

    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <div className="bg-gradient-to-b from-green-50 pt-8">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto text-center py-16">
                        <div className="mb-6 inline-flex text-sm gap-2 items-center bg-green-100 px-4 py-2 text-green-700 rounded-full">
                            <MessageSquare size={16} />
                            Get in Touch
                        </div>
                        <h1 className="mb-6 text-3xl sm:text-5xl font-medium">Contact <span className="text-green-600">Us</span></h1>
                        <p className="mb-8 text-lg text-gray-600 max-w-2xl mx-auto">
                            Have questions about PlantAid? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
                        </p>
                    </section>
                </div>

                {/* Contact Section */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto py-16">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h2 className="text-xl sm:text-2xl font-medium mb-6">Send us a message</h2>

                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="text-green-600" size={32} />
                                    </div>
                                    <h3 className="text-xl font-medium mb-2">Message Sent!</h3>
                                    <p className="text-gray-600 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition cursor-pointer"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                                            placeholder="How can we help?"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition resize-none"
                                            placeholder="Tell us more about your inquiry..."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full py-3 font-medium rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${isSubmitting
                                            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                            : 'bg-green-600 hover:bg-green-700 text-white'
                                            }`}
                                    >
                                        {isSubmitting ? (
                                            <>Sending...</>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-medium mb-6">Contact Information</h2>
                                <p className="text-gray-600 mb-8">Feel free to reach out through any of the following channels. We're always happy to hear from you!</p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Mail className="text-green-600" size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Email</h3>
                                        <p className="text-gray-600">support@plantaid.ai</p>
                                        <p className="text-gray-600">hello@plantaid.ai</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Phone className="text-blue-600" size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Phone</h3>
                                        <p className="text-gray-600">+84 (555) 123-4567</p>
                                        <p className="text-gray-600">Mon-Fri, 9am-6pm EST</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <MapPin className="text-purple-600" size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Location</h3>
                                        <p className="text-gray-600">Han Thuyen Street</p>
                                        <p className="text-gray-600">Ho Chi Minh, VN</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Clock className="text-orange-600" size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Response Time</h3>
                                        <p className="text-gray-600">We typically respond within 24 hours</p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ Link */}
                            <div className="bg-green-50 rounded-xl p-6 mt-8">
                                <h3 className="font-medium mb-2">Frequently Asked Questions</h3>
                                <p className="text-gray-600 text-sm mb-4">Have a common question? Check out our FAQ section for quick answers.</p>
                                <a href="/" className="text-green-600 font-medium text-sm hover:text-green-700 transition">
                                    View FAQ →
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
