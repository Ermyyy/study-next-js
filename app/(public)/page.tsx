export default function PublicHome() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 text-center">
            <h1 className="text-4xl font-bold">Dashboard App</h1>
            <p className="text-zinc-400 max-w-md">building a real dashboard</p>
            <div className="flex gap-4">
                <a href="/login" className="rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-500 transition">
                    Login
                </a>
                <a href="/dashboard" className="rounded-lg border border-zinc-700 px-5 py-2 hover:bg-zinc-800 transition">
                    Dashboard
                </a>
            </div>
        </main>
    )
}