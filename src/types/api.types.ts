export interface API {
    id: number;
    name: string;
    rating: number;
    description: string;
    imgSrc: string;
}

export interface WeatherForecast {
    day: string;
    weatherIcon: string;
    temperature: string;
}

export interface ApiResponse {
    status: number;
    message: string;
    data: {
        location: string;
        temperature: string;
        condition: string;
        humidity: string;
        windSpeed: string;
        sunrise: string;
        sunset: string;
        weatherIcon: string;
        forecast: WeatherForecast[];
    };
}
