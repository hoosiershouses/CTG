'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Edit, Trash2 } from 'lucide-react'
import { mockListings } from '@/lib/mockData'

export default function ListingsManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-heading">Listings</h1>
                    <p className="text-muted-foreground mt-1">Manage active listings, drafts, and archives for all properties.</p>
                </div>
                <Button className="flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Create Listing
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockListings.map(listing => (
                    <Card key={listing.id} className="glass-card overflow-hidden flex flex-col">
                        <div className="relative h-40 bg-gradient-to-tr from-primary/80 to-accent/80 p-4 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-md">PUBLISHED</Badge>
                                <div className="flex gap-2">
                                    <Button size="icon" variant="ghost" className="w-8 h-8 text-white hover:bg-white/20 rounded-full">
                                        <Eye className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="text-white">
                                <h3 className="font-bold text-lg">{listing.title}</h3>
                                <p className="opacity-80 text-sm whitespace-nowrap overflow-hidden text-ellipsis">{listing.property.name} - {listing.unit.lease_year}</p>
                            </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <div className="space-y-1">
                                    <p>Rent</p>
                                    <p className="font-bold text-foreground">${listing.unit.rent}/mo</p>
                                </div>
                                <div className="space-y-1 text-right">
                                    <p>Layout</p>
                                    <p className="font-bold text-foreground">{listing.unit.beds}B / {listing.unit.baths}B</p>
                                </div>
                            </div>

                            <div className="flex gap-2 pt-4 border-t border-border">
                                <Button variant="outline" className="flex-1 text-xs"><Edit className="w-3 h-3 mr-2" /> Edit</Button>
                                <Button variant="outline" className="flex-1 text-xs"><Trash2 className="w-3 h-3 mr-2" /> Delete</Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
