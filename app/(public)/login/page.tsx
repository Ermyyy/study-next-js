export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <div className="space-y-3">
                    <input placeholder="Email" className="w-full rounded-md bg-zinc-800 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"/>
                    <input placeholder="Password" className="w-full rounded-md bg-zinc-800 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"/>
                    <button className="w-full rounded-md bg-blue-600 py-2 font-medium hover:bg-blue-500 transition">Sign in</button>
                </div>
            </div>
        </main>
    )
}