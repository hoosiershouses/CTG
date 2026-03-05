import { ListingProps } from '@/components/ListingCard'

export const mockListings: ListingProps[] = [
    {
        id: '1',
        title: 'Luxury 4BR Corner',
        property: {
            name: 'The Standard at Bloomington',
            address: '123 Dunn St, Bloomington, IN 47408',
            neighborhood: 'Downtown / Campus',
            rating: 4.8,
            reviewsCount: 124
        },
        unit: {
            beds: 4,
            baths: 4,
            sqft: 1450,
            rent: 1150,
            furnished: true,
            pets_allowed: true,
            lease_year: '2026-2027'
        },
        photoUrl: ''
    },
    {
        id: '2',
        title: 'Cozy 2BR Flat',
        property: {
            name: 'Tenth & College',
            address: '10th & College Ave, Bloomington, IN',
            neighborhood: 'North Campus',
            rating: 4.2,
            reviewsCount: 89
        },
        unit: {
            beds: 2,
            baths: 2,
            sqft: 980,
            rent: 980,
            furnished: false,
            pets_allowed: false,
            lease_year: '2026-2027'
        },
        photoUrl: ''
    },
    {
        id: '3',
        title: 'Studio Oasis',
        property: {
            name: 'Bloomington Premium Apts',
            address: '400 E 3rd St',
            neighborhood: 'Eastside',
            rating: 4.9,
            reviewsCount: 45
        },
        unit: {
            beds: 1,
            baths: 1,
            sqft: 550,
            rent: 1400,
            furnished: true,
            pets_allowed: true,
            lease_year: '2026-2027'
        },
        photoUrl: ''
    },
    {
        id: '4',
        title: 'Affordable 3BR',
        property: {
            name: 'Stadium View',
            address: '2000 N Walnut',
            neighborhood: 'Stadium',
            rating: 3.8,
            reviewsCount: 200
        },
        unit: {
            beds: 3,
            baths: 2,
            sqft: 1100,
            rent: 750,
            furnished: true,
            pets_allowed: true,
            lease_year: '2026-2027'
        },
        photoUrl: ''
    }
]
