// Abstract MapService Provider (Leaflet / CartoDB Dark / Mapbox abstraction)

export const MapService = {
  defaultTileUrl: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap contributors',

  getTileConfig() {
    return {
      url: this.defaultTileUrl,
      attribution: this.attribution,
      maxZoom: 19
    };
  },

  calculatePolylineBounds(polylineCoordinates) {
    if (!polylineCoordinates || polylineCoordinates.length === 0) return null;
    let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
    polylineCoordinates.forEach(([lat, lng]) => {
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
    });
    return [
      [minLat, minLng],
      [maxLat, maxLng]
    ];
  }
};
