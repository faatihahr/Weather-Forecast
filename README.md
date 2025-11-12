# Weather Forecast App

Aplikasi ramalan cuaca modern dengan desain glassmorphism yang menampilkan prediksi cuaca per jam untuk Jakarta, Bekasi, dan Depok.

## ✨ Fitur

### 1. **Controlled Form dengan useState**
- Input kota menggunakan controlled component React
- State management yang efisien dengan React hooks
- Auto-update saat user mengetik

### 2. **Fetch Data Cuaca dari Mock API**
- Menampilkan data cuaca untuk 3 kota: Jakarta, Bekasi, dan Depok
- Menampilkan suhu per jam (24 jam ke depan)
- Data meliputi:
  - Waktu (per 3 jam)
  - Suhu (°C)
  - Deskripsi cuaca
  - Kelembaban (%)
  - Kecepatan angin (m/s)

### 3. **Loading & Error State**
- Loading spinner animasi saat mengambil data
- Pesan error yang jelas jika:
  - Input kosong
  - Kota tidak valid
  - Gagal fetch data

### 4. **Debouncing pada Input**
- Delay 500ms setelah user berhenti mengetik
- Optimalisasi API calls
- Menghindari request berlebihan

### 5. **Modern UI Design dengan Glassmorphism**
- Color scheme gradient purple modern
- Glass effect pada cards dengan backdrop filter
- Hover effects yang smooth
- Animasi floating pada weather icons
- 3D transform effects
- Shadow effects untuk depth
- Responsive design untuk semua devices

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (v14 atau lebih tinggi)
- npm atau yarn

### Instalasi

1. Clone repository atau download project

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Buka browser dan akses:
```
http://localhost:5174
```

## 📦 Teknologi yang Digunakan

- **React 19** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Styling dengan modern effects
- **Mock Weather API** - Custom weather data generator

## 🎨 Fitur Design

### Glassmorphism Cards
- Background blur effect
- Semi-transparent backgrounds
- Border dengan gradient
- Box shadows multilayer

### 3D Weather Icons
- Floating animation
- Rotate on hover
- Multiple shadow effects
- Drop shadow filters

### Interactive Elements
- Smooth hover transitions
- Scale transforms
- Color transitions
- Loading spinner animations

## 📱 Responsive Design

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🌐 Kota yang Tersedia

1. **Jakarta** - Suhu base: 30°C
2. **Bekasi** - Suhu base: 29°C  
3. **Depok** - Suhu base: 28°C

## 💡 Cara Menggunakan

1. **Input Manual**: Ketik nama kota di search bar
2. **Quick Select**: Klik tombol kota yang tersedia
3. **Enter Key**: Tekan Enter untuk search
4. **Search Icon**: Klik icon search untuk fetch data

## 🔄 Mock Weather API

Project ini menggunakan Mock Weather API custom yang menghasilkan data cuaca realistis berdasarkan:
- Waktu (pagi, siang, sore, malam)
- Variasi temperatur alami
- Kondisi cuaca random dengan probabilitas
- Humidity & wind speed yang realistis

## 📂 Struktur Project

```
Weather-App/
├── src/
│   ├── components/
│   │   ├── Weather.tsx          # Main weather component
│   │   └── Weather.css          # Component styling
│   ├── services/
│   │   └── mockWeatherAPI.ts    # Mock API service
│   ├── assets/
│   │   └── search_icon.png      # Search icon
│   ├── App.tsx                  # Root component
│   ├── index.css                # Global styles
│   └── main.tsx                 # Entry point
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🛠️ Development

### Build untuk Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 🎯 Implementasi Teknis

### Debouncing
```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedCity(city);
  }, 500);
  return () => clearTimeout(timer);
}, [city]);
```

### State Management
- `city`: Input value (controlled)
- `weatherData`: Fetched weather data
- `loading`: Loading state boolean
- `error`: Error message string
- `debouncedCity`: Debounced input value

### API Response Format
```typescript
interface WeatherData {
  city: string;
  hourlyForecast: HourlyForecast[];
}

interface HourlyForecast {
  time: string;
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}
```

## 🎨 Color Palette

- Primary Gradient: `#667eea` → `#764ba2`
- Glass Background: `rgba(255, 255, 255, 0.15)`
- Text: `#ffffff`
- Error: `rgba(255, 75, 75, 0.25)`

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Weather Forecast App - Modern React TypeScript Application with Glassmorphism Design

---

**Note**: Data cuaca yang ditampilkan adalah data simulasi (mock data) untuk keperluan demonstrasi. Untuk data real-time, integrasikan dengan weather API seperti OpenWeatherMap, WeatherAPI, atau API cuaca lainnya.
