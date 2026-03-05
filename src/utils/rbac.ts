import { createClient } from './supabase/server'

export async function getUserRole() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return null

    // Fetch from profiles
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    return profile?.role || 'STUDENT'
}

export async function requireRole(allowedRoles: string[]) {
    const role = await getUserRole()
    if (!role || !allowedRoles.includes(role)) {
        throw new Error('Unauthorized')
    }
    return role
}

export async function getUserCompanies() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    // Fetch company members
    const { data: memberships } = await supabase
        .from('company_members')
        .select('company_id, role, companies(name)')
        .eq('user_id', user.id)

    return memberships || []
}
