// Real HTML5 Geolocation Service with Accuracy Filtering and Anomaly Detection

export const GpsService = {
  watchId: null,

  // Haversine formula to calculate real distance between coordinates in KM
  calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  },

  requestPermissionAndCheck() {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        reject(new Error('Geolocalização não é suportada por este dispositivo.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  },

  startTracking(onPointReceived, onError, onAccuracyWarning) {
    if (!('geolocation' in navigator)) {
      onError('Dispositivo sem suporte a GPS.');
      return;
    }

    let lastPoint = null;

    this.watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy, speed, altitude } = pos.coords;

        // Filter 1: Accuracy Check (Ignore if accuracy > 30 meters)
        if (accuracy > 30) {
          if (onAccuracyWarning) {
            onAccuracyWarning(`Sinal GPS fraco (${Math.round(accuracy)}m). Procurando sinal melhor...`);
          }
          return;
        }

        const currentPoint = {
          lat: latitude,
          lng: longitude,
          accuracy,
          altitude: altitude || 0,
          timestamp: pos.timestamp
        };

        if (lastPoint) {
          const distKm = this.calculateHaversineDistance(
            lastPoint.lat,
            lastPoint.lng,
            currentPoint.lat,
            currentPoint.lng
          );

          const timeDiffSec = (currentPoint.timestamp - lastPoint.timestamp) / 1000;
          const calcSpeedKmh = timeDiffSec > 0 ? (distKm / (timeDiffSec / 3600)) : 0;

          // Filter 2: Anomaly / Jump Detection (speed > 70 km/h)
          if (calcSpeedKmh > 70) {
            console.warn('Salto de GPS ignorado:', calcSpeedKmh, 'km/h');
            return;
          }

          onPointReceived(currentPoint, distKm);
        } else {
          onPointReceived(currentPoint, 0);
        }

        lastPoint = currentPoint;
      },
      (err) => {
        let msg = 'Erro no GPS.';
        if (err.code === 1) msg = 'Permissão de localização negada pelo usuário.';
        if (err.code === 2) msg = 'Sinal de GPS indisponível.';
        if (err.code === 3) msg = 'Tempo limite de busca do GPS esgotado.';
        onError(msg);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 1000
      }
    );
  },

  stopTracking() {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }
};
