# Weather App

A clean, modern weather application that provides current weather conditions and 5-day forecasts for cities worldwide.

![Weather App Screenshot](https://i.imgur.com/placeholder.png)

## Features

- **Search by City**: Enter any city name to get current weather conditions
- **Current Location**: Use geolocation to get weather for your current position
- **Current Weather**: View temperature, humidity, wind speed, visibility, and atmospheric pressure
- **5-Day Forecast**: See upcoming weather predictions with high/low temperatures
- **Visual Weather Icons**: Emoji-based icons represent different weather conditions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## How to Use

1. Open `index.html` in your web browser
2. Type a city name in the search box and click "Search" or press Enter
3. Or click "Use My Location" to get weather for your current position
4. View current conditions and the 5-day forecast

## Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with flexbox, grid, and gradients
- **JavaScript (ES6+)** - Dynamic data fetching and DOM manipulation
- **Open-Meteo API** - Free weather data (no API key required)
- **Open-Meteo Geocoding API** - City name to coordinates conversion

## AI Usage in This Project

I used AI assistance to:
- Structure the application architecture (HTML, CSS, JS separation)
- Generate clean, responsive CSS styling with modern design patterns
- Implement the weather API integration with error handling
- Map weather condition codes to human-readable descriptions and icons

## What I Learned

This project reinforced my understanding of:
- **API Integration**: Working with REST APIs and handling asynchronous operations with `async/await`
- **Geolocation API**: Using browser geolocation with proper permission handling
- **Responsive Design**: Creating layouts that adapt to different screen sizes
- **Error Handling**: Gracefully managing network errors and invalid user inputs

## Challenges Faced

The main challenge was handling the weather API's numeric weather codes and mapping them to appropriate icons and descriptions. I created a comprehensive lookup table to ensure users see intuitive weather representations rather than raw API codes.

## What I'm Proud Of

I'm particularly proud of the clean, modern UI design that works well on both mobile and desktop. The gradient background and card-based layout give it a polished, professional appearance without needing any external CSS frameworks.

## Future Improvements

If I had more time, I would:
- Add temperature unit switching (Celsius/Fahrenheit)
- Implement a search history feature
- Add weather maps or radar visualization
- Include hourly forecast data
- Cache recent searches for offline viewing

## License

This project is open source and available under the MIT License.
