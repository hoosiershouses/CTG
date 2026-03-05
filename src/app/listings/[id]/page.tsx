'use client'

import { useParams } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { mockListings } from '@/lib/mockData'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, BedDouble, Bath, Square, Star, Calendar, Check, MessageSquare } from 'lucide-react'

export default function ListingPage() {
    const { id } = useParams()
    const listing = mockListings.find(l => l.id === id) || mockListings[0] // fallback for mock

    return (
        <>
            <Navbar />

            <main className="max-w-6xl mx-auto w-full mt-6 px-4 pb-20">
                <div className="flex flex-col gap-8">

                    {/* Header & Gallery */}
                    <div>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div>
                                <h1 className="text-3xl font-bold font-heading">{listing.title} at {listing.property.name}</h1>
                                <p className="text-muted-foreground flex items-center gap-2 mt-2">
                                    <MapPin className="w-4 h-4" /> {listing.property.address}
                                </p>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-primary">${listing.unit.rent}<span className="text-lg font-normal text-muted-foreground"> /mo</span></div>
                                <Badge variant="secondary" className="mt-2 text-sm">{listing.unit.lease_year} Lease</Badge>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px]">
                            <div className="md:col-span-3 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-90 relative overflow-hidden flex items-center justify-center">
                                <span className="text-white/50 font-bold text-2xl mix-blend-overlay">Main Photo</span>
                            </div>
                            <div className="hidden md:flex flex-col gap-4">
                                <div className="flex-1 rounded-2xl bg-secondary/20 relative overflow-hidden flex items-center justify-center border border-white/5">
                                    <span className="text-muted-foreground font-semibold">Gallery</span>
                                </div>
                                <div className="flex-1 rounded-2xl bg-secondary/20 relative overflow-hidden flex items-center justify-center border border-white/5">
                                    <span className="text-muted-foreground font-semibold">Gallery</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Details Column */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Quick Stats */}
                            <div className="flex flex-wrap gap-8 py-6 border-y border-border">
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground flex items-center gap-2"><BedDouble className="w-5 h-5" /> Bedrooms</span>
                                    <span className="text-xl font-bold">{listing.unit.beds} Beds</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground flex items-center gap-2"><Bath className="w-5 h-5" /> Bathrooms</span>
                                    <span className="text-xl font-bold">{listing.unit.baths} Baths</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground flex items-center gap-2"><Square className="w-5 h-5" /> Square Feet</span>
                                    <span className="text-xl font-bold">{listing.unit.sqft} sqft</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-5 h-5" /> Available</span>
                                    <span className="text-xl font-bold">Aug 2026</span>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h2 className="text-2xl font-bold font-heading mb-4">About this unit</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Experience premium student living at {listing.property.name}. This {listing.title} offers spacious bedrooms, modern appliances, and a prime location in {listing.property.neighborhood}.
                                    Perfect for students looking to balance academics and social life comfortably. Secure your spot for the {listing.unit.lease_year} academic year today.
                                </p>
                            </div>

                            {/* Amenities */}
                            <div>
                                <h2 className="text-2xl font-bold font-heading mb-4">Amenities</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> In-unit Washer/Dryer</div>
                                    {listing.unit.furnished && <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> Fully Furnished</div>}
                                    {listing.unit.pets_allowed && <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> Pet Friendly</div>}
                                    <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> High-Speed Internet</div>
                                    <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> Gym Access</div>
                                    <div className="flex items-center gap-2 text-muted-foreground"><Check className="text-primary w-5 h-5" /> Study Lounges</div>
                                </div>
                            </div>

                            {/* Reviews Summary */}
                            <div className="glass-card p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-2xl font-bold font-heading">Property Reviews</h2>
                                    <div className="flex items-center gap-2 text-lg font-bold">
                                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-500" /> {listing.property.rating}
                                    </div>
                                </div>
                                <p className="text-muted-foreground mb-4">Based on {listing.property.reviewsCount} verified student reviews.</p>
                                <Button variant="outline">Read all reviews</Button>
                            </div>
                        </div>

                        {/* Sidebar Contact Form */}
                        <div className="relative">
                            <div className="sticky top-24">
                                <Card className="glass-card border-primary/20">
                                    <CardHeader>
                                        <CardTitle className="text-xl font-heading">Contact Property</CardTitle>
                                        <CardDescription>Send an inquiry directly to the leasing office.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">First Name</label>
                                                    <Input placeholder="Jane" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">Last Name</label>
                                                    <Input placeholder="Doe" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Email</label>
                                                <Input type="email" placeholder="jane@iu.edu" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Message</label>
                                                <Textarea
                                                    placeholder="I'm interested in leasing this unit..."
                                                    className="min-h-[100px] resize-none"
                                                />
                                            </div>
                                            <Button className="w-full bg-primary hover:bg-primary/90 mt-2" size="lg">
                                                <MessageSquare className="w-4 h-4 mr-2" />
                                                Send Inquiry
                                            </Button>
                                            <p className="text-xs text-center text-muted-foreground mt-4">
                                                By sending this inquiry, you agree to our Terms of Service.
                                            </p>
                                        </form>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </>
    )
}
