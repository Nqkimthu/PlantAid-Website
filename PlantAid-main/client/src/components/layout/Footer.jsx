import { Leaf, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-gray-900 items-center text-white">
            <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 py-8 px-8 lg:gap-8 gap-4">
                <div>
                    <a className="flex flex-row items-center text-lg hover:cursor-pointer" href="#">
                        <Leaf className="text-green-600"/>
                        <span className="ml-2 text-lg">PlantAid</span>
                    </a>
                    <p className="text-sm text-gray-300 mt-4">Advanced AI-powered plant disease detection to help farmers and gardeners protect their crops.</p>
                </div>
                <div>
                    <h4 className="mb-4">Quick Links</h4>
                    <ul className="text-sm text-gray-300">
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Home</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Detection</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Diseases</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">About</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="mb-4">Resources</h4>
                    <ul className="text-sm text-gray-300">
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Documentation</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">API Access</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Research Papers</a>
                        </li>
                        <li className="mt-2">
                            <a className="transition hover:text-green-500" href="#">Blog</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="mb-4">Contact</h4>
                    <ul className="text-sm text-gray-300">
                        <li className="cursor-pointer mt-2 flex flex-row items-center transition hover:text-green-500">
                            <Mail size={16} /><a className="ml-2" href="mailto:info@plantaid.ai">info@plantaid.ai</a>
                        </li>
                        <li className="cursor-pointer mt-2 flex flex-row items-center transition hover:text-green-500">
                            <Phone size={16} /><a className="ml-2" href="tel:+84 (555) 123-4567">+84 (555) 123-4567</a>
                        </li>
                        <li className="cursor-pointer mt-2 flex flex-row items-center transition hover:text-green-500">
                            <MapPin size={16} /><a className="ml-2" href="https://maps.app.goo.gl/YjfyaNkYvU1otJhXA">Ho Chi Minh, VN</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="text-gray-300 text-sm text-center w-full py-8 border-t border-gray-50/5">© 2025 PlantAid. All rights reserved.</div>
        </footer>
    )
}