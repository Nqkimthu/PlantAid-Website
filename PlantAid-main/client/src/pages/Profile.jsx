import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import { ProfileSettings } from "../components/Profilesettings/layout"

export default function Profile() {
    return (
        <>
            <Header />
            <main className="bg-gray-50 pt-20 pb-16 min-h-screen">
                <ProfileSettings />
            </main>
            <Footer />
        </>
    )
}
