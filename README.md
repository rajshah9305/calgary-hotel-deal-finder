# 🏨 Calgary Hotel Deal Finder

A React TypeScript application that helps users find the cheapest hotels in Calgary with the best value for money. Built with modern web technologies and optimized for performance.

## ✨ Features

### 🚀 Core Features
- **Smart Hotel Search**: Find budget-friendly hotels across Calgary
- **Advanced Filtering**: Filter by location, price, amenities, and more
- **Weekly Rate Calculator**: Compare nightly vs. weekly rates for extended stays
- **Real-time Results**: Instant filtering and sorting of hotel options
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Booking Integration**: Direct links to major booking platforms
- **Money-Saving Tips**: Expert advice for budget-conscious travelers

### 🗺️ **NEW: Map Integration**
- **Interactive Google Maps**: Visual hotel locations with custom markers
- **Real-time Location**: Get your current location and find nearby hotels
- **Hotel Clustering**: Smart grouping of hotels in dense areas
- **Route Planning**: Get directions to hotels from your location
- **Nearby Attractions**: Discover points of interest around hotels
- **Custom Map Styling**: Beautiful, hotel-focused map design

### ⭐ **NEW: Review System & Ratings**
- **User Reviews**: Community-driven hotel ratings and feedback
- **Rich Review Content**: Photos, trip types, room details, and helpful votes
- **Rating Analytics**: Detailed breakdown of hotel ratings
- **Verified Reviews**: Authenticated user experiences
- **Review Filtering**: Sort by rating, helpfulness, and recency
- **Review Submission**: Easy-to-use review form with image uploads

### 🔌 **NEW: Real API Integration**
- **Live Hotel Data**: Real-time pricing and availability updates
- **Multiple Booking APIs**: Integration with major hotel booking platforms
- **Price History**: Track price trends over time
- **Availability Checking**: Real-time room availability
- **Price Alerts**: Get notified when prices drop
- **Nearby Attractions**: Discover local points of interest

### 📱 **NEW: React Native Mobile App**
- **Cross-Platform**: iOS and Android support
- **Native Performance**: Optimized for mobile devices
- **Offline Support**: Cache hotel data for offline viewing
- **Push Notifications**: Price alerts and booking reminders
- **Mobile-First UI**: Designed specifically for mobile users
- **Location Services**: GPS integration for nearby hotel search

## 🚀 Live Demo

[View Live App](https://calgary-hotel-deal-finder.vercel.app)

## 🛠️ Tech Stack

### Frontend
- **React 18** + **TypeScript** for type-safe development
- **Tailwind CSS** for modern, responsive styling
- **Lucide React** for beautiful, consistent icons
- **Framer Motion** for smooth animations
- **React Hook Form** for efficient form handling

### Maps & Location
- **Google Maps API** for interactive maps
- **React Google Maps** for React integration
- **Geolocation API** for user location services

### State Management
- **React Hooks** for local state management
- **Context API** for global state (when needed)
- **Async/await** for API calls

### Build & Deployment
- **Create React App** for build system
- **Vercel** for seamless deployment
- **TypeScript** for type safety
- **ESLint** for code quality

## 📱 Mobile App Tech Stack

### React Native
- **React Native 0.72.6** for cross-platform development
- **TypeScript** for type safety
- **React Navigation** for app navigation
- **React Native Maps** for mobile map integration
- **React Native Paper** for Material Design components
- **AsyncStorage** for local data persistence

### Mobile Features
- **Bottom Tab Navigation** for easy app navigation
- **Stack Navigation** for detailed screens
- **Gesture Handling** for touch interactions
- **Image Picker** for review photos
- **Calendar Integration** for date selection
- **Push Notifications** for alerts

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Google Maps API key (for map features)
- Hotel API credentials (for real data)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/calgary-hotel-deal-finder.git
   cd calgary-hotel-deal-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your API keys
   ```

4. **Start development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Mobile App Setup

1. **Install mobile dependencies**
   ```bash
   npm run mobile:setup
   ```

2. **Run on Android**
   ```bash
   npm run mobile:android
   ```

3. **Run on iOS**
   ```bash
   npm run mobile:ios
   ```

### Build for Production

```bash
npm run build
```

## 🏗️ Project Structure

```
calgary-hotel-deal-finder/
├── public/                 # Static assets
│   ├── index.html         # Main HTML file
│   └── manifest.json      # PWA manifest
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── CalgaryHotelDealFinder.tsx  # Main component
│   │   ├── HotelMap.tsx               # Map integration
│   │   └── HotelReviews.tsx           # Review system
│   ├── services/          # API services
│   │   └── hotelApi.ts   # Hotel API integration
│   ├── App.tsx           # Main app component
│   ├── App.css           # App-specific styles
│   ├── index.tsx         # Entry point
│   ├── index.css         # Global styles + Tailwind
│   └── reportWebVitals.ts
├── mobile-app/            # React Native mobile app
│   ├── src/
│   │   ├── screens/      # Mobile app screens
│   │   ├── components/   # Mobile components
│   │   └── navigation/   # Navigation setup
│   ├── App.tsx           # Mobile app entry point
│   └── package.json      # Mobile dependencies
├── package.json           # Web app dependencies & scripts
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
├── env.example            # Environment variables template
└── README.md             # This file
```

## 🎯 Key Components

### CalgaryHotelDealFinder
The main component that handles:
- Hotel data management via API service
- Search and filtering logic
- User interface rendering
- State management with React hooks
- Map and list view switching

### HotelMap
Interactive map component featuring:
- Google Maps integration
- Custom hotel markers with categories
- User location services
- Hotel clustering and info windows
- Route planning capabilities

### HotelReviews
Comprehensive review system including:
- User review submission
- Rating analytics and breakdowns
- Review filtering and sorting
- Image upload support
- Helpful voting system

### HotelApiService
API integration service providing:
- Real-time hotel search
- Price history tracking
- Availability checking
- Price alerts
- Nearby attractions data

## 🎨 Styling

The app uses **Tailwind CSS** for styling with:
- Custom color palette optimized for hotel booking
- Responsive grid layouts
- Smooth transitions and hover effects
- Consistent spacing and typography
- Dark/light theme support ready
- Mobile-first responsive design

## 📊 Data Structure

### Enhanced Hotel Interface
```typescript
interface Hotel {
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
  coordinates: { lat: number; lng: number };
  bookingLinks: Record<string, string>;
  dealHighlight: string;
  category: string;
  lastUpdated: string;
  availability: { available: boolean; roomsLeft?: number };
  policies: { checkIn: string; checkOut: string; cancellation: string; pets: boolean; smoking: boolean };
}
```

### Review System
```typescript
interface Review {
  id: string;
  hotelId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  content: string;
  helpful: number;
  verified: boolean;
  createdAt: string;
  tags: string[];
  tripType: 'business' | 'leisure' | 'family' | 'solo' | 'couple';
  images?: string[];
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect GitHub repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Automatic deployments** on every push
4. **Custom domain support**
5. **Performance monitoring**

### Environment Variables Required

```bash
# Required for map functionality
REACT_APP_GOOGLE_MAPS_KEY=your_google_maps_api_key

# Required for real hotel data
REACT_APP_HOTELS_API_KEY=your_hotels_api_key
REACT_APP_API_URL=your_api_endpoint

# Optional for enhanced features
REACT_APP_REVIEWS_API_KEY=your_reviews_api_key
REACT_APP_GOOGLE_ANALYTICS_ID=your_ga_tracking_id
```

## 🔧 Configuration

### Google Maps Setup

1. **Get API Key** from [Google Cloud Console](https://console.cloud.google.com/)
2. **Enable Maps JavaScript API** and **Places API**
3. **Set billing** for API usage
4. **Add API key** to `.env.local`

### Hotel API Integration

1. **Choose API provider** (Booking.com, Hotels.com, etc.)
2. **Get API credentials** and endpoints
3. **Configure in** `src/services/hotelApi.ts`
4. **Test with** real API calls

### Review System Setup

1. **Set up backend** for review storage
2. **Configure image upload** service
3. **Set up authentication** for verified reviews
4. **Configure moderation** system

## 📈 Performance

- **Lazy Loading**: Components load on demand
- **Image Optimization**: WebP format support with fallbacks
- **Code Splitting**: Automatic bundle optimization
- **Web Vitals**: Performance monitoring built-in
- **API Caching**: Smart caching for hotel data
- **Map Optimization**: Efficient map rendering and updates

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch

# Test mobile app
cd mobile-app && npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Hotel Data**: Real-time integration with major booking platforms
- **Google Maps**: Interactive mapping and location services
- **Icons**: Lucide React for beautiful, consistent icons
- **Design**: Tailwind CSS for rapid UI development
- **Deployment**: Vercel for seamless hosting
- **Mobile**: React Native for cross-platform mobile development

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/calgary-hotel-deal-finder/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/calgary-hotel-deal-finder/discussions)
- **Email**: your.email@example.com

## 🔮 Roadmap

### ✅ Completed Features
- [x] **Real-time Pricing**: Live hotel price updates via API
- [x] **Map Integration**: Interactive hotel location map
- [x] **User Reviews**: Community-driven hotel ratings
- [x] **Mobile App**: React Native version

### 🚧 In Development
- [ ] **Price Alerts**: Notifications for price drops
- [ ] **Multi-city Support**: Expand beyond Calgary
- [ ] **Advanced Analytics**: User behavior tracking
- [ ] **Social Features**: Share deals with friends

### 🔮 Future Plans
- [ ] **AI Recommendations**: Smart hotel suggestions
- [ ] **Virtual Tours**: 360° hotel room views
- [ ] **Loyalty Program**: Points and rewards system
- [ ] **Group Bookings**: Special rates for groups
- [ ] **International Expansion**: Multi-language support

---

**Made with ❤️ for budget-conscious travelers**

*Find the best hotel deals in Calgary and save money on your next trip!*

## 🆕 What's New in This Update

### 🌟 Major Feature Additions
1. **Real API Integration**: Live hotel data from major booking platforms
2. **Interactive Maps**: Google Maps integration with hotel locations
3. **Review System**: Complete user review and rating system
4. **Mobile App**: Full React Native mobile application

### 🔧 Technical Improvements
- **TypeScript Interfaces**: Enhanced type safety for all new features
- **API Service Layer**: Centralized API management with fallbacks
- **Component Architecture**: Modular, reusable components
- **Performance Optimization**: Lazy loading and efficient rendering

### 📱 Mobile Experience
- **Cross-Platform**: iOS and Android support
- **Native Features**: GPS, camera, push notifications
- **Mobile-First UI**: Designed specifically for mobile users
- **Offline Support**: Cached data for offline viewing

### 🗺️ Map Features
- **Interactive Markers**: Custom hotel markers with categories
- **Location Services**: User location and nearby hotel search
- **Route Planning**: Directions to hotels
- **Custom Styling**: Beautiful, hotel-focused map design

### ⭐ Review System
- **User Reviews**: Community-driven ratings and feedback
- **Rich Content**: Photos, trip types, and detailed reviews
- **Moderation**: Verified reviews and helpful voting
- **Analytics**: Rating breakdowns and trends

This update transforms your Calgary Hotel Deal Finder from a simple search tool into a comprehensive, feature-rich hotel booking platform with real-time data, interactive maps, community reviews, and a full mobile app experience!
