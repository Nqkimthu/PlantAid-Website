import { Outlet } from "react-router"
import Header from "../components/layout/Header"

export default function AuthLayout() {
    return (
        <>
            <Header />
            <main className="h-screen bg-linear-to-br from-green-50 to-blue-50 flex items-center justify-center">
                <section className="p-8 border border-gray-200 rounded-xl bg-white sm:w-110 w-full sm:h-auto h-full flex flex-col items-center justify-center">
                    <Outlet />
                </section>
            </main>
        </>
    )
}