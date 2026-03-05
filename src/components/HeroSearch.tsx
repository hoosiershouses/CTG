'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Calendar, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function HeroSearch() {
    const router = useRouter()
    const [school, setSchool] = useState('indiana-university')
    const [year, setYear] = useState('2026-2027')
    const [beds, setBeds] = useState('any')

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        router.push(`/search?school=${school}&year=${year}&beds=${beds}`)
    }

    return (
        <div className="glass-card w-full max-w-4xl mx-auto p-4 md:p-6 mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">

                <div className="w-full md:w-1/3 space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> University
                    </label>
                    <Select value={school} onValueChange={setSchool}>
                        <SelectTrigger className="glass bg-white/5 h-12">
                            <SelectValue placeholder="Select a school" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="indiana-university">Indiana University</SelectItem>
                            <SelectItem value="purdue-university">Purdue University</SelectItem>
                            <SelectItem value="university-of-michigan">University of Michigan</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="w-full md:w-1/4 space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Lease Year
                    </label>
                    <Select value={year} onValueChange={setYear}>
                        <SelectTrigger className="glass bg-white/5 h-12">
                            <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="2025-2026">2025-2026</SelectItem>
                            <SelectItem value="2026-2027">2026-2027</SelectItem>
                            <SelectItem value="2027-2028">2027-2028</SelectItem>
                            <SelectItem value="summer-2026">Summer 2026</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="w-full md:w-1/4 space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                        <Users className="w-4 h-4" /> Beds
                    </label>
                    <Select value={beds} onValueChange={setBeds}>
                        <SelectTrigger className="glass bg-white/5 h-12">
                            <SelectValue placeholder="Any beds" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="any">Any beds</SelectItem>
                            <SelectItem value="1">1 Bed</SelectItem>
                            <SelectItem value="2">2 Beds</SelectItem>
                            <SelectItem value="3">3 Beds</SelectItem>
                            <SelectItem value="4+">4+ Beds</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="w-full md:w-auto mt-4 md:mt-0">
                    <Button type="submit" size="lg" className="w-full md:w-auto h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                        <Search className="w-5 h-5 mr-2" />
                        Search
                    </Button>
                </div>
            </form>
        </div>
    )
}
