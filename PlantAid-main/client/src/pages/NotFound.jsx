import { Leaf, House } from "lucide-react"
import Button from "../components/common/Button"

export default function NotFound() {
    return (
        <div className="h-screen bg-linear-to-br from-green-50 to-blue-50 flex flex-col items-center justify-center">
            <div className="flex flex-row items-center justify-center">
                <Leaf className="text-green-600" /><span className="ml-2 text-xl">PlantAid</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mt-8">Page not found</h1>
            <Button
                variant="primary"
                size="md"
                icon={House}
                link="/"
                className="mt-8"
            >
                Back to Home
            </Button>
        </div>
    )
}