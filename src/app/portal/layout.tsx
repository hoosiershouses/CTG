import Link from 'next/link'
import { LayoutDashboard, Building, Inbox, List, Settings, LogOut } from 'lucide-react'

export default function PortalLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background flex flex-col md:flex-row">
            {/* Sidebar Desktop */}
            <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card/50 px-4 py-6">
                <div className="flex items-center gap-2 mb-8 px-2">
                    <span className="font-heading font-bold text-xl tracking-tight text-glow">
                        Portal<span className="text-primary">OS</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-2">
                    <Link href="/portal" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-sm font-medium transition-colors">
                        <LayoutDashboard className="w-4 h-4 text-muted-foreground" /> Dashboard
                    </Link>
                    <Link href="/portal/leads" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-sm font-medium transition-colors">
                        <Inbox className="w-4 h-4 text-muted-foreground" /> Leads Inbox
                        <span className="ml-auto bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-full">3</span>
                    </Link>
                    <Link href="/portal/properties" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-sm font-medium transition-colors">
                        <Building className="w-4 h-4 text-muted-foreground" /> Properties
                    </Link>
                    <Link href="/portal/listings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-sm font-medium transition-colors">
                        <List className="w-4 h-4 text-muted-foreground" /> Listings
                    </Link>
                </nav>

                <div className="mt-auto border-t border-border pt-4">
                    <Link href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-sm font-medium transition-colors mb-2">
                        <Settings className="w-4 h-4 text-muted-foreground" /> Settings
                    </Link>
                    <button className="flex items-center w-full gap-3 px-3 py-2 rounded-md hover:bg-destructive/20 hover:text-destructive text-sm font-medium transition-colors">
                        <LogOut className="w-4 h-4 text-muted-foreground" /> Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-4 md:p-8 max-h-screen overflow-y-auto w-full">
                {children}
            </main>
        </div>
    )
}
