import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Button from "../components/common/Button"
import { Target, Users, Award, Leaf, Heart, Globe } from "lucide-react"

export default function About() {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <div className="bg-gradient-to-b from-green-50 pt-8">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto text-center py-16">
                        <div className="mb-6 inline-flex text-sm gap-2 items-center bg-green-100 px-4 py-2 text-green-700 rounded-full">
                            <Leaf size={16} />
                            About PlantAid
                        </div>
                        <h1 className="mb-6 text-3xl sm:text-5xl font-medium">Protecting Plants with <span className="text-green-600">AI Technology</span></h1>
                        <p className="mb-8 text-lg text-gray-600 max-w-2xl mx-auto">
                            We're on a mission to help farmers, gardeners, and plant enthusiasts detect and treat plant diseases early, saving crops and promoting sustainable agriculture worldwide.
                        </p>
                    </section>
                </div>

                {/* Our Story */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto py-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-medium mb-6">Our Story</h2>
                            <p className="text-gray-600 mb-4">
                                PlantAid was born from a simple observation: plant diseases cost farmers billions of dollars annually and threaten global food security. Yet most diseases can be treated effectively if caught early.
                            </p>
                            <p className="text-gray-600 mb-4">
                                We combined cutting-edge machine learning with practical agricultural knowledge to create an accessible tool that anyone can use—from small-scale home gardeners to large agricultural operations.
                            </p>
                            <p className="text-gray-600">
                                Today, PlantAid has helped analyze over 10,000 plants, identifying diseases with 95% accuracy and providing actionable treatment recommendations.
                            </p>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800"
                                alt="Plants in greenhouse"
                                className="rounded-2xl shadow-xl w-full h-80 object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="bg-white py-16">
                    <div className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-medium mb-12 text-center">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-6">
                                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Target className="text-green-600" size={28} />
                                </div>
                                <h3 className="text-xl font-medium mb-3">Accuracy First</h3>
                                <p className="text-gray-600">We continuously train and improve our AI models to provide the most accurate diagnoses possible.</p>
                            </div>
                            <div className="text-center p-6">
                                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Users className="text-blue-600" size={28} />
                                </div>
                                <h3 className="text-xl font-medium mb-3">Accessibility</h3>
                                <p className="text-gray-600">We believe plant health tools should be available to everyone, from hobbyists to professionals.</p>
                            </div>
                            <div className="text-center p-6">
                                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Globe className="text-purple-600" size={28} />
                                </div>
                                <h3 className="text-xl font-medium mb-3">Sustainability</h3>
                                <p className="text-gray-600">Early disease detection means less crop loss and reduced need for chemical treatments.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto py-16">
                    <h2 className="text-2xl sm:text-3xl font-medium mb-12 text-center">Our Team</h2>
                    <div className="grid sm:grid-cols-2 gap-8">
                        <div className="text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-3xl text-white font-medium">MT</span>
                            </div>
                            <h3 className="text-lg font-medium">Minh Tân</h3>
                            <p className="text-gray-600 text-sm">Co-Founder & CEO</p>
                        </div>
                        <div className="text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-3xl text-white font-medium">KT</span>
                            </div>
                            <h3 className="text-lg font-medium">Kim Thư</h3>
                            <p className="text-gray-600 text-sm">Co-Founder & CAIO</p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
                    <div className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto text-center">
                        <h2 className="text-2xl sm:text-3xl font-medium text-white mb-4">Join Us in Protecting Plants</h2>
                        <p className="text-gray-100 mb-8 max-w-xl mx-auto">Start using PlantAid today and help us build a future where plant diseases are detected early and treated effectively.</p>
                        <div className="flex flex-row gap-4 justify-center">
                            <Button variant="white" link="/login">
                                Get started free
                            </Button>
                            <Button variant="white-outline" link="/login">
                                Log in
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
