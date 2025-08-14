import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, MapPin, Star, ExternalLink, Phone, Wifi, Car, Coffee, Utensils, Dumbbell, Bath, Map, MessageCircle, AlertCircle } from 'lucide-react';
import { hotelApiService, Hotel, SearchParams } from '../services/hotelApi';
import HotelMap from './HotelMap';
import HotelReviews from './HotelReviews';

const CalgaryHotelDealFinder = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [maxPrice, setMaxPrice] = useState(200);
  const [location, setLocation] = useState('all');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'distance' | 'weekly'>('price');
  const [searchResults, setSearchResults] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [showReviews, setShowReviews] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // Set default dates (today + 7 days for a week stay)
  useEffect(() => {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    setCheckIn(today.toISOString().split('T')[0]);
    setCheckOut(nextWeek.toISOString().split('T')[0]);
  }, []);

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    
    try {
      const searchParams: SearchParams = {
        checkIn,
        checkOut,
        guests,
        location: location === 'all' ? undefined : location,
        maxPrice,
        amenities: amenities.length > 0 ? amenities : undefined,
        sortBy,
        page: 1,
        limit: 20
      };

      const response = await hotelApiService.searchHotels(searchParams);
      setSearchResults(response.hotels);
    } catch (error) {
      console.error('Error searching hotels:', error);
      // Fallback to existing mock data
      setSearchResults(getFallbackHotelData());
    } finally {
      setIsLoading(false);
    }
  }, [checkIn, checkOut, guests, location, maxPrice, amenities, sortBy]);

  // Auto-search when filters change
  useEffect(() => {
    handleSearch();
  }, [location, maxPrice, amenities, sortBy]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  };

  const toggleAmenity = (amenity: string) => {
    setAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    if (viewMode === 'map') {
      setShowMap(false);
      setViewMode('list');
    }
  };

  const getFallbackHotelData = (): Hotel[] => {
    // Return the existing mock data structure but with new Hotel interface
    return [
      {
        id: '1',
        name: "HI Calgary City Centre Hostel",
        price: 38,
        weeklyPrice: 266,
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
          roomsLeft: 3
        },
        policies: {
          checkIn: "3:00 PM",
          checkOut: "11:00 AM",
          cancellation: "Free cancellation until 24 hours before check-in",
          pets: false,
          smoking: false
        }
      },
      // Add more hotels with coordinates...
    ];
  };

  const amenityIcons: Record<string, JSX.Element> = {
    wifi: <Wifi className="w-4 h-4" />,
    parking: <Car className="w-4 h-4" />,
    breakfast: <Coffee className="w-4 h-4" />,
    restaurant: <Utensils className="w-4 h-4" />,
    fitness: <Dumbbell className="w-4 h-4" />,
    pool: <Bath className="w-4 h-4" />,
    shuttle: <Car className="w-4 h-4" />,
    kitchen: <Utensils className="w-4 h-4" />,
    laundry: <Wifi className="w-4 h-4" />,
    coffee: <Coffee className="w-4 h-4" />
  };

  const locations: { value: string; label: string }[] = [
    { value: 'all', label: 'All Areas' },
    { value: 'Downtown', label: 'Downtown Calgary' },
    { value: 'Airport', label: 'Airport Area' },
    { value: 'Southwest', label: 'Southwest Calgary' },
    { value: 'Northeast', label: 'Northeast Calgary' },
    { value: 'Northwest', label: 'Northwest Calgary' }
  ];

  const amenityOptions: { value: string; label: string }[] = [
    { value: 'wifi', label: 'Free WiFi' },
    { value: 'parking', label: 'Free Parking' },
    { value: 'breakfast', label: 'Free Breakfast' },
    { value: 'kitchen', label: 'Kitchen/Kitchenette' },
    { value: 'pool', label: 'Pool' },
    { value: 'fitness', label: 'Fitness Center' },
    { value: 'shuttle', label: 'Airport Shuttle' }
  ];

  const nights = calculateNights();

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">🏨 Calgary Hotel Deal Finder</h1>
        <p className="text-lg text-gray-600">Find the cheapest hotels in Calgary with the best value for money</p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {[1,2,3,4,5,6].map(num => (
                <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {locations.map(loc => (
                <option key={loc.value} value={loc.value}>{loc.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters */}
        <div className="border-t pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price per Night: CAD ${maxPrice}
              </label>
              <input
                type="range"
                min="30"
                max="200"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="price">Lowest Price</option>
                <option value="weekly">Best Weekly Rate</option>
                <option value="rating">Highest Rating</option>
                <option value="distance">Nearest to You</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
              <div className="flex flex-wrap gap-2">
                {amenityOptions.map(amenity => (
                  <button
                    key={amenity.value}
                    onClick={() => toggleAmenity(amenity.value)}
                    className={`px-3 py-1 rounded-full text-xs border ${
                      amenities.includes(amenity.value)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    {amenity.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stay Duration Info */}
      <div className="bg-blue-100 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-blue-800 font-medium">
              {nights} night{nights > 1 ? 's' : ''} stay
            </span>
          </div>
          <div className="text-blue-600 font-medium">
            {nights >= 7 ? '✨ Weekly stay discounts available!' : 'Extend to 7+ nights for weekly discounts'}
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {searchResults.length} Hotel{searchResults.length !== 1 ? 's' : ''} Found
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'list' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            List View
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'map' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Map className="w-4 h-4 inline mr-2" />
            Map View
          </button>
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Finding the best deals...</p>
        </div>
      ) : viewMode === 'map' ? (
        <HotelMap
          hotels={searchResults}
          selectedHotel={selectedHotel}
          onHotelSelect={handleHotelSelect}
        />
      ) : (
        <div className="space-y-6">
          {searchResults.map(hotel => (
            <div key={hotel.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                
                <div className="md:w-2/3 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {hotel.category}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {hotel.location}
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                          {hotel.rating} ({hotel.reviewCount})
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {hotel.phone}
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{hotel.address}</p>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                        <p className="text-green-800 font-medium text-sm">💡 {hotel.dealHighlight}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-600 mb-1">
                        CAD ${hotel.price}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">per night</div>
                      
                      {hotel.weeklyPrice && nights >= 7 && (
                        <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-2 mb-2">
                          <div className="text-sm font-medium text-yellow-800">Weekly Rate</div>
                          <div className="text-lg font-bold text-yellow-800">
                            CAD ${hotel.weeklyPrice}
                          </div>
                          <div className="text-xs text-yellow-700">
                            Save CAD ${(hotel.price * 7) - hotel.weeklyPrice}
                          </div>
                        </div>
                      )}
                      
                      <div className="text-lg font-semibold text-gray-800">
                        Total: CAD ${hotel.weeklyPrice && nights >= 7 ? hotel.weeklyPrice : hotel.price * nights}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {hotel.amenities.map(amenity => (
                        <div key={amenity} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full text-xs">
                          {amenityIcons[amenity]}
                          <span className="capitalize">{amenity}</span>
                        </div>
                      ))}
                    </div>
                    
                    <ul className="grid grid-cols-2 gap-1 text-sm text-gray-600">
                      {hotel.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setSelectedHotel(hotel);
                        setShowReviews(true);
                      }}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>View Reviews</span>
                    </button>
                    
                    {Object.entries(hotel.bookingLinks).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="capitalize">Book on {platform}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tips Section */}
      <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Money-Saving Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <ul className="space-y-2">
            <li>• Book directly with hotels for potential weekly discounts</li>
            <li>• Extended stay hotels offer better value for 7+ nights</li>
            <li>• Choose hotels with free breakfast to save $15/day</li>
            <li>• Consider airport area hotels for cheaper rates</li>
          </ul>
          <ul className="space-y-2">
            <li>• Avoid weekends and Calgary Stampede (July) for better prices</li>
            <li>• Book 90+ days in advance for best rates</li>
            <li>• Hotels with kitchens save $30-50/day on meals</li>
            <li>• Free parking saves $15-25/day in downtown</li>
          </ul>
        </div>
      </div>

      {/* Reviews Modal */}
      {showReviews && selectedHotel && (
        <HotelReviews
          hotel={selectedHotel}
          onClose={() => {
            setShowReviews(false);
            setSelectedHotel(null);
          }}
        />
      )}
    </div>
  );
};

export default CalgaryHotelDealFinder;
