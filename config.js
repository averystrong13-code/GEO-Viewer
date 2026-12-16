// Target GEO Viewer settings. Keep this file in the same GitHub folder as index.html.

// The Apps Script web app's /exec link.
window.TGV_API_URL = 'https://script.google.com/macros/s/AKfycbwTSufzgThlY9L7tHXVO_KD5LLCWNxp8BcGNB3d3rvZ_HIIIjvclb2wVmzlso4SQFi1/exec';

// Google Maps API key (Maps JavaScript API), restricted to this site's address.
// Leave empty to use the OpenStreetMap background instead.
window.TGV_MAPS_KEY = 'AIzaSyC8VUMRJDEAvZSlWNSlpGgRzXnMk3ED2Zo';

// Export PDF timing, in seconds. The export always waits at least the minimum,
// then until the map has finished loading, up to the maximum. Raise the minimum
// if exported maps come out half-drawn.
window.TGV_EXPORT_MIN_SECONDS = 2;
window.TGV_EXPORT_MAX_SECONDS = 20;
