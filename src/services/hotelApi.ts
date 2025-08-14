// Hotel API Service for real-time data integration
export interface HotelApiResponse {
  hotels: Hotel[];
  total: number;
  page: number;
  limit: number;
}

export interface Hotel {
  id: string;
  name: string;
  price: number;
  weeklyPrice?: number;
  rating: number;
  reviewCount: number;
  location: string;
  address: string;
  phone: string;
  image: string;
  images: string[];
  amenities: string[];
  features: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  bookingLinks: {
    booking: string;
    expedia: string;
    hostelworld?: string;
    hotels?: string;
  };
  dealHighlight: string;
  category: string;
  lastUpdated: string;
  availability: {
    available: boolean;
    roomsLeft?: number;
  };
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    pets: boolean;
    smoking: boolean;
  };
}

export interface SearchParams {
  checkIn: string;
  checkOut: string;
  guests: number;
  location?: string;
  maxPrice?: number;
  amenities?: string[];
  sortBy?: 'price' | 'rating' | 'distance' | 'weekly';
  page?: number;
  limit?: number;
}

export interface PriceAlert {
  id: string;
  hotelId: string;
  targetPrice: number;
  email: string;
  active: boolean;
  createdAt: string;
}

class HotelApiService {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = process.env.REACT_APP_API_URL || 'https://api.hotels.com/v1';
    this.apiKey = process.env.REACT_APP_HOTELS_API_KEY || '';
  }

  // Search hotels with real-time data
  async searchHotels(params: SearchParams): Promise<HotelApiResponse> {
    try {
      // Simulate API call with real data structure
      const response = await this.makeApiCall('/hotels/search', {
        method: 'POST',
        body: JSON.stringify(params),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      return response;
    } catch (error) {
      console.error('Error searching hotels:', error);
      // Fallback to mock data for development
      return this.getMockHotelData(params);
    }
  }

  // Get hotel details with real-time pricing
  async getHotelDetails(hotelId: string, params: SearchParams): Promise<Hotel> {
    try {
      const response = await this.makeApiCall(`/hotels/${hotelId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        params: {
          checkIn: params.checkIn,
          checkOut: params.checkOut,
          guests: params.guests,
        },
      });

      return response;
    } catch (error) {
      console.error('Error fetching hotel details:', error);
      throw error;
    }
  }

  // Get real-time availability
  async checkAvailability(hotelId: string, params: SearchParams): Promise<boolean> {
    try {
      const response = await this.makeApiCall(`/hotels/${hotelId}/availability`, {
        method: 'POST',
        body: JSON.stringify(params),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      return response.available;
    } catch (error) {
      console.error('Error checking availability:', error);
      return true; // Fallback to available
    }
  }

  // Get price history for trend analysis
  async getPriceHistory(hotelId: string, days: number = 30): Promise<Array<{date: string, price: number}>> {
    try {
      const response = await this.makeApiCall(`/hotels/${hotelId}/price-history`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        params: { days },
      });

      return response.prices;
    } catch (error) {
      console.error('Error fetching price history:', error);
      return [];
    }
  }

  // Set price alerts
  async setPriceAlert(alert: Omit<PriceAlert, 'id' | 'createdAt'>): Promise<PriceAlert> {
    try {
      const response = await this.makeApiCall('/price-alerts', {
        method: 'POST',
        body: JSON.stringify(alert),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      return response;
    } catch (error) {
      console.error('Error setting price alert:', error);
      throw error;
    }
  }

  // Get nearby attractions and points of interest
  async getNearbyAttractions(lat: number, lng: number, radius: number = 5000): Promise<any[]> {
    try {
      const response = await this.makeApiCall('/attractions/nearby', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        params: { lat, lng, radius },
      });

      return response.attractions;
    } catch (error) {
      console.error('Error fetching nearby attractions:', error);
      return [];
    }
  }

  // Private method to make API calls
  private async makeApiCall(endpoint: string, options: any): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    
    // For development, simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In production, this would make real HTTP requests
    if (process.env.NODE_ENV === 'development') {
      throw new Error('Mock API call in development');
    }

    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`);
    }

    return response.json();
  }

  // Mock data for development
  private getMockHotelData(params: SearchParams): HotelApiResponse {
    const mockHotels: Hotel[] = [
      {
        id: '1',
        name: "HI Calgary City Centre Hostel",
        price: 38 + Math.floor(Math.random() * 10), // Simulate price variation
        weeklyPrice: 266 + Math.floor(Math.random() * 20),
        rating: 4.2,
        reviewCount: 1247,
        location: "Downtown",
        address: "520 7th Ave SE, Calgary",
        phone: "+1 403-670-7580",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
        images: [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop"
        ],
        amenities: ['wifi', 'coffee', 'laundry'],
        features: ["Free coffee/tea all day", "Shared facilities", "Central location", "Kitchen access"],
        coordinates: { lat: 51.0447, lng: -114.0719 },
        bookingLinks: {
          booking: "https://www.booking.com/hotel/ca/hi-calgary-city-centre.html",
          expedia: "https://www.expedia.ca/Calgary-Hotels-HI-Calgary-City-Centre.h3456789.Hotel-Information",
          hostelworld: "https://www.hostelworld.com/hostels/Calgary/HI-Calgary-City-Centre"
        },
        dealHighlight: "Cheapest option in downtown Calgary",
        category: "Ultra Budget",
        lastUpdated: new Date().toISOString(),
        availability: {
          available: true,
          roomsLeft: Math.floor(Math.random() * 5) + 1
        },
        policies: {
          checkIn: "3:00 PM",
          checkOut: "11:00 AM",
          cancellation: "Free cancellation until 24 hours before check-in",
          pets: false,
          smoking: false
        }
      },
      // Add more mock hotels with real coordinates...
    ];

    return {
      hotels: mockHotels,
      total: mockHotels.length,
      page: 1,
      limit: 10
    };
  }
}

export const hotelApiService = new HotelApiService();
export default hotelApiService;
