import { API, ApiResponse } from '../types/api.types';

export const apiData: API[] = [
    {
        id: 1,
        name: 'Weather API',
        rating: 4.5,
        description:
            'Provides real-time weather updates and forecasts. asmnnnnnnaaaaaaaaaaaaaaaaaaaaaaa',
        imgSrc: 'https://assets.apilayer.com/api_listings/ipstack.png',
    },
    {
        id: 2,
        name: 'Finance API',
        rating: 4.7,
        description: 'Access financial data, exchange rates, and more.',
        imgSrc: '/path/to/finance-api.png',
    },
    {
        id: 3,
        name: 'Maps API',
        rating: 4.3,
        description: 'Interactive map data and geolocation services.',
        imgSrc: '/path/to/maps-api.png',
    },
    {
        id: 4,
        name: 'E-commerce API',
        rating: 4.8,
        description: 'Manage product listings, orders, and users.',
        imgSrc: '/path/to/ecommerce-api.png',
    },
];

export const mockApiResponse: ApiResponse = {
    status: 200,
    message: 'Success',
    data: {
        location: 'New York, NY',
        temperature: '72°F',
        condition: 'Sunny',
        humidity: '45%',
        windSpeed: '8 mph',
        sunrise: '6:45 AM',
        sunset: '7:30 PM',
        weatherIcon: 'sun',
        forecast: [
            {
                day: 'Monday',
                weatherIcon: 'sun',
                temperature: '75°F',
            },
            {
                day: 'Tuesday',
                weatherIcon: 'cloud',
                temperature: '70°F',
            },
            {
                day: 'Wednesday',
                weatherIcon: 'rain',
                temperature: '65°F',
            },
        ],
    },
};
