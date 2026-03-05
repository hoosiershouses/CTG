import Link from 'next/link'
import { MapPin, BedDouble, Bath, Square, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export interface ListingProps {
    id: string
    title: string
    property: {
        name: string
        address: string
        neighborhood: string
        rating: number
        reviewsCount: number
    }
    unit: {
        beds: number
        baths: number
        sqft: number
        rent: number
        furnished: boolean
        pets_allowed: boolean
        lease_year: string
    }
    photoUrl: string
}

export function ListingCard({ listing }: { listing: ListingProps }) {
    return (
        <Link href={`/listings/${listing.id}`}>
            <Card className="overflow-hidden bg-card/50 backdrop-blur-md border border-white/10 hover:border-primary/50 transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                    {/* Mock Image Placeholder using gradients for premium feel */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80 group-hover:scale-105 transition-transform duration-500" />
                    {listing.photoUrl && (
                        <img
                            src={listing.photoUrl}
                            alt={listing.title}
                            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay group-hover:scale-105 transition-transform duration-500"
                        />
                    )}

                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-md border-0 font-semibold">
                            {listing.unit.lease_year}
                        </Badge>
                        {listing.unit.furnished && (
                            <Badge variant="secondary" className="bg-primary/80 text-primary-foreground backdrop-blur-md border-0">
                                Furnished
                            </Badge>
                        )}
                    </div>

                    <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-white/90 text-black backdrop-blur-md border-0 flex items-center gap-1 font-bold">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-500" /> {listing.property.rating}
                        </Badge>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="text-2xl font-bold text-white">${listing.unit.rent}<span className="text-sm font-normal text-white/70"> /mo</span></div>
                    </div>
                </div>

                <CardContent className="p-4 space-y-3">
                    <div>
                        <h3 className="font-bold text-lg line-clamp-1">{listing.property.name} - {listing.title}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" /> {listing.property.neighborhood}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-sm font-medium pt-2 border-t border-border/50">
                        <div className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-muted-foreground" /> {listing.unit.beds} Bed</div>
                        <div className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-muted-foreground" /> {listing.unit.baths} Bath</div>
                        <div className="flex items-center gap-1.5"><Square className="w-4 h-4 text-muted-foreground" /> {listing.unit.sqft} sqft</div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
