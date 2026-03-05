import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Home, TrendingUp, CheckCircle2 } from 'lucide-react'

export default function PortalDashboard() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold font-heading">Welcome back, Sarah</h1>
                <p className="text-muted-foreground mt-1">Here's what's happening at The Standard today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Active Listings</CardTitle>
                        <Home className="w-4 h-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">14</div>
                        <p className="text-xs text-muted-foreground mt-1">+2 from last week</p>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">New Leads</CardTitle>
                        <Users className="w-4 h-4 text-accent" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">38</div>
                        <p className="text-xs text-muted-foreground mt-1">+12 in the last 24h</p>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Tours Scheduled</CardTitle>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8</div>
                        <p className="text-xs text-muted-foreground mt-1">For this week</p>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Lease Progress</CardTitle>
                        <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">78%</div>
                        <p className="text-xs text-muted-foreground mt-1">Pre-leased for '26-'27</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="glass-card col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Inquiries</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-semibold text-sm">Jason Miller</p>
                                        <p className="text-xs text-muted-foreground">Interested in 4BR Corner Unit</p>
                                    </div>
                                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20">NEW</Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card col-span-1">
                    <CardHeader>
                        <CardTitle>To-do List</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                                <span className="text-sm font-medium">Review pending application #1042</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground line-through">
                                <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-primary bg-primary text-primary-foreground" />
                                <span className="text-sm font-medium">Publish Fall 2026 sub-leases</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                                <span className="text-sm font-medium">Respond to James (Review Moderation)</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
