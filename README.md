# 🏨 Calgary Hotel Deal Finder

A React TypeScript application that helps users find the cheapest hotels in Calgary with the best value for money. Built with modern web technologies and optimized for performance.

## ✨ Features

- **Smart Hotel Search**: Find budget-friendly hotels across Calgary
- **Advanced Filtering**: Filter by location, price, amenities, and more
- **Weekly Rate Calculator**: Compare nightly vs. weekly rates for extended stays
- **Real-time Results**: Instant filtering and sorting of hotel options
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Booking Integration**: Direct links to major booking platforms
- **Money-Saving Tips**: Expert advice for budget-conscious travelers

## 🚀 Live Demo

[View Live App](https://calgary-hotel-deal-finder.vercel.app)

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App
- **Deployment**: Vercel
- **Performance**: Web Vitals

## 📱 Screenshots

![App Screenshot](screenshot.png)

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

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

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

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
│   │   └── CalgaryHotelDealFinder.tsx
│   ├── App.tsx           # Main app component
│   ├── App.css           # App-specific styles
│   ├── index.tsx         # Entry point
│   ├── index.css         # Global styles + Tailwind
│   └── reportWebVitals.ts
├── package.json           # Dependencies & scripts
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
└── README.md             # This file
```

## 🎯 Key Components

### CalgaryHotelDealFinder
The main component that handles:
- Hotel data management
- Search and filtering logic
- User interface rendering
- State management with React hooks

### Features
- **Search Form**: Date selection, guest count, location
- **Filters**: Price range, amenities, sorting options
- **Results Display**: Hotel cards with detailed information
- **Responsive Layout**: Mobile-first design approach

## 🎨 Styling

The app uses **Tailwind CSS** for styling with:
- Custom color palette optimized for hotel booking
- Responsive grid layouts
- Smooth transitions and hover effects
- Consistent spacing and typography
- Dark/light theme support ready

## 📊 Data Structure

Each hotel object contains:
```typescript
interface Hotel {
  id: number;
  name: string;
  price: number;
  weeklyPrice: number;
  rating: number;
  location: string;
  address: string;
  phone: string;
  image: string;
  amenities: string[];
  features: string[];
  bookingLinks: Record<string, string>;
  dealHighlight: string;
  category: string;
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect GitHub repository to Vercel**
2. **Automatic deployments** on every push
3. **Custom domain support**
4. **Performance monitoring**

### Manual Deployment

```bash
npm run build
# Upload build/ folder to your hosting provider
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local development:
```bash
REACT_APP_API_URL=your_api_url_here
REACT_APP_GOOGLE_MAPS_KEY=your_maps_key_here
```

### Tailwind Customization

Edit `tailwind.config.js` to customize:
- Colors
- Fonts
- Spacing
- Breakpoints
- Custom utilities

## 📈 Performance

- **Lazy Loading**: Components load on demand
- **Optimized Images**: WebP format support
- **Code Splitting**: Automatic bundle optimization
- **Web Vitals**: Performance monitoring built-in

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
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

- **Hotel Data**: Curated list of budget hotels in Calgary
- **Icons**: Lucide React for beautiful, consistent icons
- **Design**: Tailwind CSS for rapid UI development
- **Deployment**: Vercel for seamless hosting

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/calgary-hotel-deal-finder/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/calgary-hotel-deal-finder/discussions)
- **Email**: your.email@example.com

## 🔮 Roadmap

- [ ] **Real-time Pricing**: Live hotel price updates
- [ ] **Map Integration**: Interactive hotel location map
- [ ] **User Reviews**: Community-driven hotel ratings
- [ ] **Price Alerts**: Notifications for price drops
- [ ] **Mobile App**: React Native version
- [ ] **Multi-city Support**: Expand beyond Calgary

---

**Made with ❤️ for budget-conscious travelers**

*Find the best hotel deals in Calgary and save money on your next trip!*
