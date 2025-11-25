# NASA APOD Explorer 🚀

A beautiful, full-stack application for exploring NASA's Astronomy Picture of the Day. Discover the cosmos through stunning astronomical images and videos, travel back in time to any date since 1995, and let the universe surprise you with random cosmic discoveries.

![NASA APOD Explorer](https://api.nasa.gov/assets/img/general/apod.jpg)

## Features

### Dashboard (Today's APOD)
- View today's stunning astronomy picture
- Full HD image support with click-to-expand modal
- Complete explanation and image credits
- Responsive layout for all devices

### Gallery View
- Browse the last 14 days of cosmic images
- Masonry-style grid with featured hero image
- Smooth animations and hover effects
- Quick preview with detailed modal view

### Explore View
- **Date Picker**: Travel to any date from June 16, 1995 to today
- **Cosmic Roulette**: Discover random astronomy pictures
- Shuffle feature for new random discoveries

## Tech Stack

### Backend (Node.js)
- **Express.js** - RESTful API server
- **node-cache** - In-memory caching with TTL and max size
- **dotenv** - Secure environment variable management
- **CORS** - Cross-origin resource sharing

### Frontend (React)
- **React 18** - Modern UI with hooks
- **Vite** - Lightning-fast development server
- **CSS3** - Custom styling with CSS variables
- **Google Fonts** - Playfair Display + Outfit

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nasa-apod-explorer.git
   cd nasa-apod-explorer
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp env.example .env
   
   # Edit .env and add your NASA API key (optional - DEMO_KEY works for testing)
   # Get your free API key at: https://api.nasa.gov/
   ```

4. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Running Locally

1. **Start the backend server** (Terminal 1)
   ```bash
   cd server
   npm start
   ```
   Server runs at: `http://localhost:3001`

2. **Start the frontend** (Terminal 2)
   ```bash
   cd client
   npm run dev
   ```
   App runs at: `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/apod` | Get today's APOD |
| GET | `/api/apod/:date` | Get APOD by date (YYYY-MM-DD) |
| GET | `/api/apod/range` | Get APODs for date range |
| GET | `/api/apod/random` | Get random APODs |
| GET | `/api/apod/cache/stats` | View cache statistics |
| DELETE | `/api/apod/cache` | Clear cache |

### Query Parameters

**Range endpoint:**
- `start_date` - Start date (YYYY-MM-DD)
- `end_date` - End date (YYYY-MM-DD)

**Random endpoint:**
- `count` - Number of random images (1-20, default: 5)

## Project Structure

```
nasa-apod-explorer/
├── server/                    # Backend API
│   ├── src/
│   │   ├── index.js          # Express server entry
│   │   ├── config.js         # Configuration
│   │   ├── cache.js          # Caching service
│   │   ├── nasaService.js    # NASA API integration
│   │   ├── routes/
│   │   │   └── apod.js       # APOD routes
│   │   └── middleware/
│   │       └── errorHandler.js
│   ├── package.json
│   └── env.example
│
├── client/                    # React Frontend
│   ├── src/
│   │   ├── main.jsx          # React entry
│   │   ├── App.jsx           # Main app component
│   │   ├── index.css         # Global styles
│   │   ├── components/       # UI Components
│   │   │   ├── Header.jsx
│   │   │   ├── TodayView.jsx
│   │   │   ├── GalleryView.jsx
│   │   │   ├── ExploreView.jsx
│   │   │   ├── ApodCard.jsx
│   │   │   ├── ApodModal.jsx
│   │   │   └── ...
│   │   ├── hooks/            # Custom React hooks
│   │   │   └── useApod.js
│   │   └── services/         # API service
│   │       └── api.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## Caching Strategy

The backend implements intelligent caching:

- **Today's APOD**: 30-minute TTL (may update)
- **Historical APODs**: 1-hour TTL (configurable)
- **Range requests**: 1-hour TTL
- **Random requests**: Not cached (should be different each time)
- **Max cache size**: 100 entries (configurable)
- **LRU eviction**: Oldest entries removed when limit reached

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NASA_API_KEY` | `DEMO_KEY` | Your NASA API key |
| `PORT` | `3001` | Server port |
| `CACHE_TTL` | `3600` | Cache TTL in seconds |
| `CACHE_MAX_KEYS` | `100` | Maximum cached entries |

## Design Philosophy

The UI features a **deep space aesthetic** with:
- Dark void backgrounds with subtle nebula gradients
- Warm amber/gold accents representing stellar objects
- Animated twinkling stars background
- Typography combining elegant serifs with modern sans-serif
- Smooth animations and micro-interactions
- Fully responsive design for mobile to desktop

## License

MIT License - feel free to use this project for learning and exploration!

## Acknowledgments

- [NASA Open APIs](https://api.nasa.gov/) for providing the APOD data
- The astronomy community for 25+ years of stunning images

---

*"Somewhere, something incredible is waiting to be known."* - Carl Sagan

