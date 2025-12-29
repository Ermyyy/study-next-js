import { Sidebar } from "@/components/layout/Sidebar";
import { ReactNode } from "react";

export default function DashboardLayout({children}:{children: ReactNode}) {
    return (
        <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
            <Sidebar/>
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    )
}