import { Sparkles, Upload, Zap, Shield, Target, Users, Droplets, Wind, Bug, Leaf } from "lucide-react"
import Disease from "../components/home/Disease"
import Solution from "../components/home/Solution"
import Button from "../components/common/Button"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"

export default function Home() {
    return (
        <>
            <Header />
            <main>
                {/* Introduction */}
                <div className="bg-linear-to-b from-green-50 pt-8">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto flex flex-row items-center justify-between lg:gap-16 gap-8 py-16">
                        <div className="md:w-1/2">
                            <div className="mb-6 inline-flex text-s gap-1 items-center bg-green-100 px-4 py-2 text-sm text-green-700 rounded-full"><Sparkles className="p-1" />AI-Powered Detection</div>
                            <h1 className="mb-6 text-3xl sm:text-4xl lg:text-6xl">Detect Plant Diseases <span className="text-green-600">Instantly</span></h1>
                            <p className="mb-6 text-gray-600">Upload a photo of your plant and get instant AI-powered diagnosis. Identify diseases early and save your crops with our advanced detection system.</p>
                            <div className="mb-6 flex flex-row text-sm font-medium items-center gap-4 md:justify-start justify-center">
                                <Button variant="primary" icon={Upload} link="/login">
                                    Get started free
                                </Button>
                                <Button variant="outline" link="/login">
                                    Log in
                                </Button>
                            </div>
                            <div className="flex flex-row md:items-start md:gap-10 gap-20 leading-none text-gray-600 items-center md:justify-start justify-center">
                                <div className="max-w-20">
                                    <div className="text-2xl sm:text-3xl text-green-600">50+</div>
                                    <span className="text-sm">Diseases Detected</span>
                                </div>
                                <div className="max-w-20">
                                    <div className="text-2xl sm:text-3xl text-green-600">95%</div>
                                    <span className="text-sm">Accuracy Rate</span>
                                </div>
                                <div className="max-w-20">
                                    <div className="text-2xl sm:text-3xl text-green-600">10k+</div>
                                    <span className="text-sm">Plants Analyzed</span>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 md:block hidden">
                            <img className="xl:max-h-110 lg:max-h-130 max-h-110 h-full w-full object-cover rounded-2xl shadow-xl" src="https://images.unsplash.com/photo-1725369865388-f68dc148678d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwcGxhbnQlMjBsZWF2ZXN8ZW58MXx8fHwxNzYxMTMxOTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Plant" />
                        </div>
                    </section>
                </div>

                {/* About */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto flex md:flex-row flex-col items-center justify-between md:gap-16 gap-8 md:py-4 lg:py-8">
                    <div className="lg:w-1/2 lg:block md:hidden">
                        <img className="xl:h-full lg:h-100 md:w-auto w-200 md:h-full h-50 object-cover rounded-2xl shadow-xl" src="https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxMTY1OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="" />
                    </div>
                    <div className="lg:w-1/2">
                        <h2 className="mb-6 sm:text-4xl text-2xl sm:text-left text-center">AI-Powered Plant Disease Detection</h2>
                        <p className="mb-6 text-gray-600">Our advanced machine learning model has been trained on thousands of plant images to accurately identify over 50 different plant diseases across various crop types.</p>
                        <p className=" text-gray-600">Whether you're a home gardener or a professional farmer, our tool helps you detect diseases early and take action before it's too late. Simply upload a photo of your plant, and our AI will analyze it within seconds.</p>
                        <Button variant="primary" link="/login" className="lg:mx-0 mx-auto block mt-8">
                            Start detecting now
                        </Button>
                    </div>
                </section>

                {/* Solutions */}
                <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 pb-16 pt-8">
                    <Solution
                        solutionIcon={<Zap />}
                        solutionName="Fast & Accurate"
                        solutionDescription="Get instant results with 95% accuracy using advanced AI algorithms"
                    />
                    <Solution
                        solutionIcon={<Shield />}
                        solutionName="Reliable Detection"
                        solutionDescription="Trained on thousands of plant disease images for precise identification"
                    />
                    <Solution
                        solutionIcon={<Users />}
                        solutionName="Easy to Use"
                        solutionDescription="Simple upload process - just snap a photo and get results"
                    />
                    <Solution
                        solutionIcon={<Target />}
                        solutionName="Actionable Insights"
                        solutionDescription="Receive detailed treatment recommendations and prevention tips"
                    />
                </section>

                {/* Diseases */}
                <div className="bg-gray-50">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto flex flex-col items-center py-16">
                        <h2 className="mb-6 md:text-4xl text-2xl">Common Plant Diseases</h2>
                        <p className="mb-6 text-lg text-gray-600 text-center sm:w-120 w-full">Learn about the most common plant diseases we can detect and how to identify them</p>
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                            <Disease
                                bgColor="bg-blue-50"
                                textColor="text-blue-600"
                                diseaseIcon={<Droplets />}
                                diseaseName="Late Blight"
                                diseaseType="Fungal"
                                diseaseDescription="A disease causing dark lesions on leaves and stems, eventually destroying the plant."
                                affectedPlants={["Tomato", "Potato"]}
                            />
                            <Disease
                                bgColor="bg-purple-50"
                                textColor="text-purple-600"
                                diseaseIcon={<Wind />}
                                diseaseName="Powdery MildewBlight"
                                diseaseType="Fungal"
                                diseaseDescription="White powdery spots on leaves that can spread and reduce plant vigor."
                                affectedPlants={["Cucumber", "Squash", "Rose"]}
                            />
                            <Disease
                                bgColor="bg-red-50"
                                textColor="text-red-600"
                                diseaseIcon={<Bug />}
                                diseaseName="Bacterial Spot"
                                diseaseType="Bacterial"
                                diseaseDescription="Small dark spots with yellow halos on leaves, stems, and fruit."
                                affectedPlants={["Pepper", "Tomato"]}
                            />
                            <Disease
                                bgColor="bg-orange-50"
                                textColor="text-orange-600"
                                diseaseIcon={<Leaf />}
                                diseaseName="Leaf Curl"
                                diseaseType="Viral"
                                diseaseDescription="Leaves become distorted, curled, and discolored, affecting plant growth."
                                affectedPlants={["Peach", "Tomato"]}
                            />
                            <Disease
                                bgColor="bg-yellow-50"
                                textColor="text-yellow-600"
                                diseaseIcon={<Droplets />}
                                diseaseName="Early Blight"
                                diseaseType="Fungal"
                                diseaseDescription="Causes dark concentric rings on lower leaves, progressing upward."
                                affectedPlants={["Tomato", "Potato"]}
                            />
                            <Disease
                                bgColor="bg-green-50"
                                textColor="text-green-600"
                                diseaseIcon={<Bug />}
                                diseaseName="Mosaic Virus"
                                diseaseType="Viral"
                                diseaseDescription="Creates a mosaic pattern of light and dark green on leaves."
                                affectedPlants={["Tobacco", "Cucumber"]}
                            />
                        </div>
                        <span className="mt-16">
                            <Button variant="primary" link="/signup">
                                Sign up to start detecting
                            </Button>
                        </span>
                    </section>
                </div>

                {/* Sign Up */}
                <div className="bg-linear-to-r from-green-600 to-blue-600">
                    <section className="xl:w-6xl lg:w-4xl lg:px-0 md:w-full md:px-16 px-4 mx-auto flex flex-col items-center py-16">
                        <h2 className="mb-6 sm:text-4xl text-2xl text-white text-center">Ready to Protect Your Plants?</h2>
                        <p className="mb-6 text-lg text-gray-100 lg:w-full sm:w-120 w-full text-center">Learn about the most common plant diseases we can detect and how to identify them</p>
                        <div className="inline-flex flex-row items-center gap-4">
                            <Button variant="white" link="/login">
                                Get started free
                            </Button>
                            <Button variant="white-outline" link="/login">
                                Log in
                            </Button>
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    )
}