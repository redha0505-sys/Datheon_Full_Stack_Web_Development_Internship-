# Atmos — Real-Time Weather Forecast & Climate Telemetry (Task 3)

A responsive weather dashboard developed for the Datheon Full Stack Web Development Internship.

## Features
- Global city search and matching location choices.
- Current temperature, conditions with dynamic icons, feels-like temperature, humidity, wind speed, atmospheric surface pressure and precipitation.
- Five forecast cards (today plus the next four days), each with high and low temperature.
- Celsius/Fahrenheit toggle, condition-based hero colors and nighttime styling.
- Loading indicator, invalid-location and network-error messages, request timeout, retry and refresh.
- Responsive desktop and mobile layout.

## Tech stack
HTML5, CSS3, JavaScript ES6+, asynchronous Fetch API and DOM manipulation. Uses the Open-Meteo weather and geocoding REST APIs instead of the suggested OpenWeatherMap service; no API key is required for non-commercial educational usage. An internet connection is required. The initial city is Chennai. All displayed weather readings are retrieved from the API, never fabricated. Current weather is model-based rather than a direct station observation.

## API sources
- Forecast docs: https://open-meteo.com/en/docs
- Geocoding docs: https://open-meteo.com/en/docs/geocoding-api
- Attribution: Weather data by Open-Meteo (https://open-meteo.com/); location data by GeoNames (https://www.geonames.org/).

## Source files
- `index.html` — search controls, current weather, metrics, forecast.
- `style.css` — responsive design and dynamic weather backgrounds.
- `script.js` — asynchronous requests, weather code mapping, rendering, errors and unit conversion.

## Run
Extract the folder and open `index.html` in a modern browser with internet access. If the browser blocks requests from local files, use a local web server (`python -m http.server 8000`) or GitHub Pages.

## Manual test checklist
1. Open the site with internet access; verify current Chennai weather appears.
2. Search for London, choose the desired location if prompted, and confirm forecast updates.
3. Check five forecast cards and the humidity, wind and pressure values.
4. Change Celsius to Fahrenheit and verify all temperatures update.
5. Search for a nonexistent location and confirm an error is shown.
6. Disconnect the network and refresh; confirm the error and retry controls work.
7. Check the mobile layout.

## Deployment
Upload this whole folder to the public `Datheon_Full_Stack_Web_Development_Internship` repository. Enable GitHub Pages from the main branch/root and open the folder's published URL, e.g. `https://USERNAME.github.io/Datheon_Full_Stack_Web_Development_Internship/Task_3_Weather_App/`.

Author: Redha M S
