import { Suspense } from "react"

function RouteLoader() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-transparent text-white">
            <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.24em] text-mist-200/70">
                Loading experience
            </div>
        </main>
    )
}

export function SuspendedRoute({ children }) {
    return (
        <Suspense fallback={<RouteLoader />}>
            {children}
        </Suspense>
    )
}
