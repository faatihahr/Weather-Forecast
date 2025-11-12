// BMKG Weather API untuk Jakarta, Bekasi, dan Depok
// Mengambil data cuaca dari API BMKG Indonesia

// Mapping kota ke kode wilayah BMKG
const cityRegionCodes: { [key: string]: string } = {
  Jakarta: '31.71', // DKI Jakarta
  Bekasi: '32.71',  // Jawa Barat - Bekasi
  Depok: '32.01',   // Jawa Barat - Depok
};

// Mapping kode cuaca BMKG ke deskripsi dan icon
const bmkgWeatherCodes: { [key: number]: { description: string; icon: string } } = {
  0: { description: 'cerah', icon: '01d' },
  1: { description: 'cerah berawan', icon: '02d' },
  2: { description: 'berawan', icon: '03d' },
  3: { description: 'berawan tebal', icon: '04d' },
  4: { description: 'hujan ringan', icon: '10d' },
  5: { description: 'hujan sedang', icon: '09d' },
  6: { description: 'hujan lebat', icon: '11d' },
  7: { description: 'hujan sangat lebat', icon: '11d' },
  8: { description: 'hujan ekstrem', icon: '11d' },
  9: { description: 'kabut', icon: '50d' },
  10: { description: 'kabut tebal', icon: '50d' },
};

// Fetch weather data from BMKG API
export const getBMKGWeatherData = async (cityName: string) => {
  const regionCode = cityRegionCodes[cityName];
  if (!regionCode) {
    throw new Error(`Kota ${cityName} tidak didukung`);
  }

  try {
    // Fetch from BMKG API
    const response = await fetch(`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=32.16.05`);
    if (!response.ok) {
      throw new Error(`BMKG API error: ${response.status}`);
    }

    const bmkgData = await response.json();

    // Transform BMKG data to match expected format
    const hourlyForecast = bmkgData.data.map((item: any) => {
      const weatherCode = bmkgWeatherCodes[item.weather] || bmkgWeatherCodes[0];
      const timestamp = new Date(item.datetime).getTime() / 1000;

      return {
        dt: timestamp,
        main: {
          temp: parseInt(item.t),
          humidity: parseInt(item.hu),
        },
        weather: [
          {
            description: weatherCode.description,
            icon: weatherCode.icon,
          },
        ],
        wind: {
          speed: parseFloat(item.ws),
        },
      };
    });

    return {
      city: {
        name: cityName,
        country: 'ID',
      },
      list: hourlyForecast,
    };
  } catch (error) {
    console.error('Error fetching from BMKG API:', error);
    return getFallbackWeatherData(cityName);
  }
};

// Fallback mock data jika API BMKG gagal
const getFallbackWeatherData = (cityName: string) => {
  const baseTemp = cityRegionCodes[cityName] === '31.71' ? 30 : cityRegionCodes[cityName] === '32.71' ? 29 : 28;
  const currentHour = new Date().getHours();

  return new Promise((resolve) => {
    setTimeout(() => {
      const hourlyForecast = [];

      for (let i = 0; i < 8; i++) {
        const hour = (currentHour + i * 3) % 24;

        let tempVariation = 0;
        if (hour >= 6 && hour < 12) {
          tempVariation = -3 + (hour - 6);
        } else if (hour >= 12 && hour < 15) {
          tempVariation = 3;
        } else if (hour >= 15 && hour < 18) {
          tempVariation = 2 - (hour - 15);
        } else if (hour >= 18 && hour < 22) {
          tempVariation = -1 - (hour - 18);
        } else {
          tempVariation = -4;
        }

        const randomVariation = Math.random() * 2 - 1;
        const temp = Math.round(baseTemp + tempVariation + randomVariation);

        const rand = Math.random();
        let weatherIndex: number;
        if (hour >= 14 && hour < 18) {
          weatherIndex = rand < 0.3 ? 4 : rand < 0.5 ? 3 : rand < 0.7 ? 2 : rand < 0.85 ? 1 : 0;
        } else if (hour >= 6 && hour < 12) {
          weatherIndex = rand < 0.6 ? 0 : rand < 0.8 ? 1 : 2;
        } else {
          weatherIndex = rand < 0.4 ? 1 : rand < 0.7 ? 2 : rand < 0.85 ? 3 : 0;
        }

        const weather = bmkgWeatherCodes[weatherIndex];

        let humidity: number;
        if (weatherIndex >= 4) {
          humidity = 75 + Math.floor(Math.random() * 20);
        } else if (weatherIndex >= 2) {
          humidity = 60 + Math.floor(Math.random() * 20);
        } else {
          humidity = 50 + Math.floor(Math.random() * 20);
        }

        const windSpeed = (1 + Math.random() * 4).toFixed(1);

        hourlyForecast.push({
          dt: Date.now() / 1000 + i * 10800,
          main: {
            temp: temp,
            humidity: humidity,
          },
          weather: [
            {
              description: weather.description,
              icon: weather.icon,
            },
          ],
          wind: {
            speed: parseFloat(windSpeed),
          },
        });
      }

      const responseData = {
        city: {
          name: cityName,
          country: 'ID',
        },
        list: hourlyForecast,
      };

      resolve(responseData);
    }, 500);
  });
};

// Validate if city is supported
export const isValidCity = (cityName: string): boolean => {
  return cityName in cityRegionCodes;
};
