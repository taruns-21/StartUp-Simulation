// Mock data for EOE 2.0 simulation
import type { Venue, Service, Template } from './types';

export const mockVenues: Venue[] = [
    {
        id: 'v1',
        name: 'The Grand Ballroom',
        image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
        rating: 4.8,
        reviews: 342,
        capacity: 800,
        price: 250000,
        type: 'indoor',
        location: 'Indiranagar',
        badges: ['verified', 'premium', 'ai-pick'],
        available: true,
        matchScore: 94
    },
    {
        id: 'v2',
        name: 'Sunset Gardens',
        image: 'https://images.unsplash.com/photo-1464366400600-716872ee84ba?w=800&q=80',
        rating: 4.5,
        reviews: 218,
        capacity: 500,
        price: 180000,
        type: 'outdoor',
        location: 'Whitefield',
        badges: ['verified'],
        available: true,
        matchScore: 87
    },
    {
        id: 'v3',
        name: 'Royal Orchid Resort',
        image: 'https://images.unsplash.com/photo-1561587637-29bd39c636f3?w=800&q=80',
        rating: 4.9,
        reviews: 456,
        capacity: 1000,
        price: 350000,
        type: 'resort',
        location: 'Yelahanka',
        badges: ['premium'],
        available: true,
        matchScore: 91
    },
    {
        id: 'v4',
        name: 'Lakeside Pavilion',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        rating: 4.6,
        reviews: 189,
        capacity: 400,
        price: 150000,
        type: 'outdoor',
        location: 'Sarjapur',
        badges: ['new'],
        available: true,
        matchScore: 82
    },
    {
        id: 'v5',
        name: 'City Heights Hotel',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfe22?w=800&q=80',
        rating: 4.4,
        reviews: 267,
        capacity: 600,
        price: 200000,
        type: 'hotel',
        location: 'MG Road',
        badges: ['verified'],
        available: false,
        matchScore: 79
    }
];

export const mockCaterers: Service[] = [
    {
        id: 'c1',
        name: 'Royal Kitchens',
        icon: 'utensils',
        price: 0,
        pricePerHead: 800,
        vendor: 'Royal Kitchens',
        rating: 4.7,
        style: 'North Indian',
        status: 'quoted',
        badges: ['verified', 'premium']
    },
    {
        id: 'c2',
        name: 'Udupi Grand',
        icon: 'utensils',
        price: 0,
        pricePerHead: 450,
        vendor: 'Udupi Grand',
        rating: 4.5,
        style: 'South Indian',
        status: 'available',
        badges: ['new']
    },
    {
        id: 'c3',
        name: 'Gourmet Catering',
        icon: 'utensils',
        price: 0,
        pricePerHead: 1500,
        vendor: 'Gourmet Catering',
        rating: 4.9,
        style: 'Multi-Cuisine',
        status: 'quoted',
        badges: ['premium']
    }
];

export const mockPhotographers: Service[] = [
    {
        id: 'p1',
        name: 'PixelStory',
        icon: 'camera',
        price: 75000,
        vendor: 'PixelStory',
        rating: 4.9,
        style: 'Candid + Drone',
        status: 'quoted',
        badges: ['premium']
    },
    {
        id: 'p2',
        name: 'Flash Studio',
        icon: 'camera',
        price: 40000,
        vendor: 'Flash Studio',
        rating: 4.4,
        style: 'Traditional',
        status: 'available',
        badges: []
    },
    {
        id: 'p3',
        name: 'WedShoot Pro',
        icon: 'camera',
        price: 60000,
        vendor: 'WedShoot Pro',
        rating: 4.7,
        style: 'Cinematic',
        status: 'confirmed',
        badges: ['verified']
    }
];

export const mockMusic: Service[] = [
    {
        id: 'm1',
        name: 'DJ Sensation',
        icon: 'music',
        price: 25000,
        vendor: 'DJ Sensation',
        rating: 4.8,
        style: 'Bollywood/Pop',
        status: 'available',
        badges: ['verified']
    },
    {
        id: 'm2',
        name: 'Acoustic Soul',
        icon: 'music',
        price: 18000,
        vendor: 'Acoustic Soul',
        rating: 4.9,
        style: 'Live Band',
        status: 'available',
        badges: ['new']
    }
];

export const mockTemplates: Template[] = [
    {
        id: 't1',
        name: 'Royal Palace Wedding',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfe22?w=800&q=80',
        cost: 2500000,
        guests: 400,
        location: 'Udaipur',
        matchScore: 96,
        description: 'Luxury palace wedding with traditional grandeur'
    },
    {
        id: 't2',
        name: 'Garden Celebration',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?w=800&q=80',
        cost: 800000,
        guests: 250,
        location: 'Bangalore',
        matchScore: 92,
        description: 'Elegant outdoor garden ceremony'
    },
    {
        id: 't3',
        name: 'Beachside Bliss',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        cost: 1200000,
        guests: 150,
        location: 'Goa',
        matchScore: 88,
        description: 'Intimate beach wedding with sunset views'
    }
];

// Helper function to get services by type
export const getServicesByType = (type: 'caterer' | 'photographer' | 'music'): Service[] => {
    switch (type) {
        case 'caterer':
            return mockCaterers;
        case 'photographer':
            return mockPhotographers;
        case 'music':
            return mockMusic;
        default:
            return [];
    }
};
