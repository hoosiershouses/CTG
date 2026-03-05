import Link from 'next/link'
import { HeroSearch } from '@/components/HeroSearch'
import { Building2, Key, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { Navbar } from '@/components/Navbar'

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center -mt-20 pt-32 pb-20 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-forwards">
            🎉 Now live at Indiana University
          </div>
          <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter opacity-0 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-forwards [animation-delay:200ms]">
            The modern way to <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              find & lease student housing.
            </span>
          </h1>
          <p className="text-xl text-muted-foreground w-full max-w-2xl mx-auto opacity-0 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-forwards [animation-delay:400ms]">
            Ditch the endless scrolling and sketchy property managers. Review leases, find roommates, and pay rent—all in one place.
          </p>
        </div>

        <div className="opacity-0 animate-in fade-in fill-mode-forwards [animation-delay:600ms] w-full">
          <HeroSearch />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-32 text-left opacity-0 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-forwards [animation-delay:800ms]">
          <div className="glass-card p-8 space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Discover & Compare</h3>
            <p className="text-muted-foreground">Search available units by lease year, view verified company reviews, and tour virtually.</p>
          </div>
          <div className="glass-card p-8 space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary">
              <Key className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Digital Leasing</h3>
            <p className="text-muted-foreground">Apply, sign, and store your lease securely on platform. No more printing or scanning needed.</p>
          </div>
          <div className="glass-card p-8 space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Split & Pay</h3>
            <p className="text-muted-foreground">Split deposits and rent natively with your roommates. Auto-pay ensures you never face a late fee.</p>
          </div>
        </div>
      </main>
    </>
  )
}
