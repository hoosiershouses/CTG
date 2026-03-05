'use client'

import { useParams } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { mockListings } from '@/lib/mockData'
import { ListingCard } from '@/components/ListingCard'
import { Button } from '@/components/ui/button'
import { Star, Building, Globe, MapPin, BadgeCheck } from 'lucide-react'

export default function CompanyPage() {
    const { id } = useParams()
    // Mock company data derived from mockListings
    const company = {
        name: 'Standard Student Living',
        description: 'We offer premium student housing experiences nationwide with top-tier amenities, secure buildings, and dedicated property management teams.',
        website: 'https://standardliving.com',
        founded: 2010,
        rating: 4.8,
        reviewsCount: 342
    }

    return (
        <>
            <Navbar />

            <main className="flex-1 max-w-6xl mx-auto w-full mt-6 px-4 pb-20 space-y-12">
                {/* Company Header */}
                <div className="glass-card p-8 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                            <Building className="w-10 h-10" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-3xl font-bold font-heading">{company.name}</h1>
                                <BadgeCheck className="text-blue-500 w-6 h-6" />
                            </div>
                            <p className="text-muted-foreground mt-2 max-w-xl">{company.description}</p>

                            <div className="flex items-center gap-4 mt-4 text-sm font-medium">
                                <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-500" /> {company.rating} ({company.reviewsCount} reviews)</span>
                                <a href={company.website} className="flex items-center gap-1 text-primary hover:underline"><Globe className="w-4 h-4" /> Website</a>
                                <span className="flex items-center gap-1 text-muted-foreground"><MapPin className="w-4 h-4" /> Based in IN</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <Button size="lg" className="mr-2">Write a Review</Button>
                    </div>
                </div>

                {/* Company Listings Grid */}
                <div>
                    <h2 className="text-2xl font-bold font-heading mb-6 border-b border-border pb-2">Properties Managed</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockListings.map(listing => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                </div>

                {/* Recent Reviews (Mock) */}
                <div>
                    <h2 className="text-2xl font-bold font-heading mb-6 border-b border-border pb-2">Recent Verified Reviews</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="glass-card p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">IU</div>
                                        <div>
                                            <h4 className="font-bold text-sm">Indiana University Student</h4>
                                            <p className="text-xs text-muted-foreground">Leased 2025-2026</p>
                                        </div>
                                    </div>
                                    <div className="flex">
                                        {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-500" />)}
                                    </div>
                                </div>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    "Maintenance was always super fast when we had an issue with the sink. The leasing office staff is friendly, but sometimes the package room gets too full during finals week."
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center mt-8">
                        <Button variant="outline">Load More Reviews</Button>
                    </div>
                </div>

            </main>
        </>
    )
}
