import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Button from "../components/common/Button"
import { Upload, Zap, Search, FileText, CheckCircle, ArrowRight, Leaf, Shield, Clock, BarChart } from "lucide-react"

export default function Solution() {
    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <div className="bg-gradient-to-b from-green-50 pt-8">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto text-center py-16">
                        <div className="mb-6 inline-flex text-sm gap-2 items-center bg-green-100 px-4 py-2 text-green-700 rounded-full">
                            <Zap size={16} />
                            Our Solution
                        </div>
                        <h1 className="mb-6 text-3xl sm:text-5xl font-medium">AI-Powered Plant <span className="text-green-600">Disease Detection</span></h1>
                        <p className="mb-8 text-lg text-gray-600 max-w-2xl mx-auto">
                            Harness the power of advanced machine learning to identify plant diseases instantly. Just upload a photo and get actionable treatment recommendations.
                        </p>
                        <Button variant="primary" icon={Upload} link="/login">
                            Try it now
                        </Button>
                    </section>
                </div>

                {/* How It Works */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto py-16">
                    <h2 className="text-2xl sm:text-3xl font-medium mb-12 text-center">How It Works</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                                <Upload className="text-green-600" size={28} />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
                            </div>
                            <h3 className="text-lg font-medium mb-2">Upload Image</h3>
                            <p className="text-gray-600 text-sm">Take a clear photo of the affected plant leaf and upload it to our system.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                                <Search className="text-blue-600" size={28} />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</div>
                            </div>
                            <h3 className="text-lg font-medium mb-2">AI Analysis</h3>
                            <p className="text-gray-600 text-sm">Our advanced AI model analyzes the image to identify potential diseases.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                                <FileText className="text-purple-600" size={28} />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</div>
                            </div>
                            <h3 className="text-lg font-medium mb-2">Get Diagnosis</h3>
                            <p className="text-gray-600 text-sm">Receive a detailed diagnosis with disease name, severity, and confidence level.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                                <CheckCircle className="text-orange-600" size={28} />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-medium">4</div>
                            </div>
                            <h3 className="text-lg font-medium mb-2">Take Action</h3>
                            <p className="text-gray-600 text-sm">Follow our actionable treatment recommendations to save your plants.</p>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="bg-white py-16">
                    <div className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-medium mb-12 text-center">Why Choose PlantAid?</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="flex gap-4 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
                                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Zap className="text-green-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-2">Instant Results</h3>
                                    <p className="text-gray-600">Get disease identification results in just seconds, not hours or days.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Shield className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-2">95% Accuracy</h3>
                                    <p className="text-gray-600">Our AI model is trained on thousands of images for reliable detection.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
                                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Leaf className="text-purple-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-2">50+ Diseases</h3>
                                    <p className="text-gray-600">Detect a wide range of plant diseases across various crop types.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <BarChart className="text-orange-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-2">Track History</h3>
                                    <p className="text-gray-600">Keep a record of all your scans and monitor your plant health over time.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Supported Diseases */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto py-16">
                    <h2 className="text-2xl sm:text-3xl font-medium mb-6 text-center">Diseases We Detect</h2>
                    <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">Our AI can identify these common plant diseases with high accuracy</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['Late Blight', 'Powdery Mildew', 'Bacterial Spot', 'Leaf Curl', 'Early Blight', 'Mosaic Virus', 'Rust', 'Anthracnose', 'Downy Mildew', 'Black Spot', 'Leaf Scorch', 'Root Rot'].map((disease, index) => (
                            <span key={index} className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-700 hover:bg-green-50 hover:border-green-200 transition cursor-default">
                                {disease}
                            </span>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
                    <div className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto text-center">
                        <h2 className="text-2xl sm:text-3xl font-medium text-white mb-4">Ready to Protect Your Plants?</h2>
                        <p className="text-gray-100 mb-8 max-w-xl mx-auto">Start detecting plant diseases today. It's free and takes just seconds.</p>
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
