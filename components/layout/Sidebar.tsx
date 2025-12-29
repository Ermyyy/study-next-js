'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Profile", href: "/dashboard/profile" },
  { label: "Settings", href: "/dashboard/settings" },
]
export function Sidebar() {
    const pathname = usePathname()
    return (
        <aside className="w-60 border-r border-zinc-800 p-4">
            <h2 className="mb-6 text-lg font-semibold">Dashboard</h2>
            <nav className="flex flex-col gap-1">
                {navItems.map(item => {
                    const isActive = pathname === item.href
                    return (
                        <Link key={item.href} href={item.href} className={`rounded-md px-3 py-2 transition ${isActive ? "bg-blue-600 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}>
                            {item.label}
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}