'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Mail, Phone, Calendar as CalendarIcon, MoreVertical } from 'lucide-react'

// Mock Leads
const initialLeads = [
    { id: 1, name: 'Jason Miller', email: 'jmiller@iu.edu', phone: '317-555-0192', listing: '4BR Corner', status: 'NEW', date: '2h ago' },
    { id: 2, name: 'Sarah Jenkins', email: 'sjenk@iu.edu', phone: '812-555-8392', listing: 'Studio Oasis', status: 'CONTACTED', date: 'Yesterday' },
    { id: 3, name: 'Mike Patterson', email: 'mpatt@iu.edu', phone: '312-555-0421', listing: 'Affordable 3BR', status: 'TOURED', date: '2 days ago' },
    { id: 4, name: 'Emily White', email: 'ewhite@iu.edu', phone: '404-555-9922', listing: 'Cozy 2BR Flat', status: 'APPLIED', date: 'Last week' },
]

type Status = 'NEW' | 'CONTACTED' | 'TOURED' | 'APPLIED' | 'LEASED' | 'CLOSED'

const statusColors: Record<Status, string> = {
    NEW: 'bg-primary/20 text-primary border-primary/20',
    CONTACTED: 'bg-blue-500/20 text-blue-500 border-blue-500/20',
    TOURED: 'bg-purple-500/20 text-purple-500 border-purple-500/20',
    APPLIED: 'bg-orange-500/20 text-orange-500 border-orange-500/20',
    LEASED: 'bg-green-500/20 text-green-500 border-green-500/20',
    CLOSED: 'bg-gray-500/20 text-gray-500 border-gray-500/20'
}

export default function LeadsInbox() {
    const [leads, setLeads] = useState(initialLeads)

    return (
        <div className="space-y-6 flex flex-col h-[calc(100vh-48px)]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-heading">Leads Inbox</h1>
                    <p className="text-muted-foreground mt-1">Manage inquiries and track the leasing pipeline.</p>
                </div>
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search students or listings..." className="pl-9 glass" />
                </div>
            </div>

            {/* Leads Table */}
            <Card className="glass-card flex-1 overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-card/50 border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-medium">Student</th>
                                <th className="px-6 py-4 font-medium">Contact</th>
                                <th className="px-6 py-4 font-medium">Listing Interested</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Received</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {leads.map((lead) => (
                                <tr key={lead.id} className="hover:bg-muted/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-foreground">{lead.name}</td>
                                    <td className="px-6 py-4 text-muted-foreground space-y-1">
                                        <div className="flex items-center gap-2"><Mail className="w-3 h-3" /> {lead.email}</div>
                                        <div className="flex items-center gap-2"><Phone className="w-3 h-3" /> {lead.phone}</div>
                                    </td>
                                    <td className="px-6 py-4">{lead.listing}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant="secondary" className={statusColors[lead.status as Status]}>
                                            {lead.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{lead.date}</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
