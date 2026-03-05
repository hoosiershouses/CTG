'use client'

import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { ListingCard } from '@/components/ListingCard'
import { mockListings } from '@/lib/mockData'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter, Map as MapIcon, SlidersHorizontal, Search as SearchIcon } from 'lucide-react'

export default function SearchPage() {
    const [priceRange, setPriceRange] = useState([500, 2500])
    const [beds, setBeds] = useState('any')
    const [baths, setBaths] = useState('any')

    return (
        <>
            <Navbar />

            <main className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full mt-6 px-4 gap-6 pb-20">

                {/* Mobile Filter Toggle */}
                <div className="md:hidden flex gap-2">
                    <Button variant="outline" className="w-full flex gap-2">
                        <Filter className="w-4 h-4" /> Filters
                    </Button>
                    <Button variant="outline" className="w-full flex gap-2">
                        <MapIcon className="w-4 h-4" /> Map View
                    </Button>
                </div>

                {/* Sidebar Filters */}
                <aside className="hidden md:flex flex-col w-64 shrink-0 gap-6 glass-card p-6 h-fit sticky top-24">
                    <div className="flex items-center gap-2 font-bold text-lg mb-2">
                        <SlidersHorizontal className="w-5 h-5" /> Filters
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Price Range /mo</label>
                            <Slider
                                defaultValue={[500, 2500]}
                                max={3000}
                                step={50}
                                value={priceRange}
                                onValueChange={setPriceRange}
                                className="mt-6"
                            />
                            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}+</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border">
                            <label className="text-sm font-medium mb-2 block">Lease Year</label>
                            <Select defaultValue="2026-2027">
                                <SelectTrigger>
                                    <SelectValue placeholder="Lease Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2025-2026">2025-2026</SelectItem>
                                    <SelectItem value="2026-2027">2026-2027</SelectItem>
                                    <SelectItem value="summer-2026">Summer 2026</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="pt-4 border-t border-border">
                            <label className="text-sm font-medium mb-2 block">Bedrooms</label>
                            <div className="flex flex-wrap gap-2">
                                {['Any', '1', '2', '3', '4+'].map(num => (
                                    <button
                                        key={num}
                                        onClick={() => setBeds(num)}
                                        className={`px-3 py-1.5 rounded-md text-sm transition-colors border ${beds === num ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-accent border-border'}`}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border">
                            <label className="text-sm font-medium mb-2 block">Bathrooms</label>
                            <div className="flex flex-wrap gap-2">
                                {['Any', '1', '2', '3', '4+'].map(num => (
                                    <button
                                        key={num}
                                        onClick={() => setBaths(num)}
                                        className={`px-3 py-1.5 rounded-md text-sm transition-colors border ${baths === num ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-accent border-border'}`}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border flex flex-col gap-2">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-gray-300 text-primary w-4 h-4" />
                                Furnished Only
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-gray-300 text-primary w-4 h-4" />
                                Pet Friendly
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-gray-300 text-primary w-4 h-4" />
                                Parking Available
                            </label>
                        </div>

                        <Button className="w-full mt-4">Apply Filters</Button>
                    </div>
                </aside>

                {/* Results */}
                <div className="flex-1 flex flex-col gap-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold font-heading">Indiana University Housing</h1>
                            <p className="text-muted-foreground">{mockListings.length} units available matching criteria.</p>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <div className="relative w-full sm:w-64">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input placeholder="Search property name..." className="pl-9" />
                            </div>
                            <Select defaultValue="recommended">
                                <SelectTrigger className="w-[140px] hidden sm:flex">
                                    <SelectValue placeholder="Sort" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="recommended">Recommended</SelectItem>
                                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                                    <SelectItem value="newest">Newest</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {mockListings.map(listing => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                </div>
            </main>
        </>
    )
}
