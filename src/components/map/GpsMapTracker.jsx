import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useApp } from '../../context/AppContext';
import { GpsService } from '../../services/GpsService';
import { ActivityService } from '../../services/ActivityService';
import { MapService } from '../../services/MapService';
import { Play, Pause, Square, MapPin, Footprints, Clock, Zap, Flame, Compass, Navigation, AlertTriangle, Crosshair, Unlock, Lock } from 'lucide-react';
import { ActivitySummaryModal } from './ActivitySummaryModal';

// Custom Marker Icon
const athleteIcon = L.divIcon({
  className: 'custom-leaflet-marker',
  html: `<div style="
    width: 26px; 
    height: 26px; 
    background: #00F2FE; 
    border: 3.5px solid #FFFFFF; 
    border-radius: 50%; 
    box-shadow: 0 0 20px #00F2FE, 0 0 40px #00F2FE;
  "></div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// Component to handle map centering modes (Follow User / Recenter)
const MapController = ({ position, mapMode }) => {
  const map = useMap();
  useEffect(() => {
    if (mapMode === 'follow' && position) {
      map.setView([position.lat, position.lng], map.getZoom(), { animate: true });
    }
  }, [position, mapMode, map]);
  return null;
};

export const GpsMapTracker = () => {
  const { userProfile, showToast } = useApp();

  // Initial SP Location default fallback if GPS denied
  const defaultCenter = { lat: -23.5874, lng: -46.6576 };

  const [currentPosition, setCurrentPosition] = useState(defaultCenter);
  const [routePolyline, setRoutePolyline] = useState([]);
  const [isTracking, setIsTracking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gpsError, setGpsError] = useState(null);
  const [accuracyWarning, setAccuracyWarning] = useState(null);

  // Map Centering Modes: 'follow' (Seguir Usuário) | 'free' (Mapa Livre)
  const [mapMode, setMapMode] = useState('follow');

  // Stats
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [distanceKm, setDistanceKm] = useState(0.0);
  const [elevationM, setElevationM] = useState(0);

  const [completedActivityModal, setCompletedActivityModal] = useState(null);

  // Active Seconds Timer
  useEffect(() => {
    let timer = null;
    if (isTracking && !isPaused) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTracking, isPaused]);

  // Request initial position check
  useEffect(() => {
    GpsService.requestPermissionAndCheck()
      .then((pos) => {
        const initPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCurrentPosition(initPos);
        setRoutePolyline([[initPos.lat, initPos.lng]]);
        setGpsError(null);
      })
      .catch((err) => {
        console.warn('Usando localização padrão.', err);
      });
  }, []);

  // Handle Real GPS Start
  const handleStartTracking = async () => {
    try {
      await GpsService.requestPermissionAndCheck();
      setGpsError(null);
      setIsTracking(true);
      setIsPaused(false);

      GpsService.startTracking(
        (point, distIncKm) => {
          setAccuracyWarning(null);
          const newPos = { lat: point.lat, lng: point.lng };
          setCurrentPosition(newPos);

          setRoutePolyline((prev) => [...prev, [point.lat, point.lng]]);
          if (distIncKm > 0) {
            setDistanceKm((prev) => Number((prev + distIncKm).toFixed(2)));
          }
          if (point.altitude) {
            setElevationM((prev) => Math.max(prev, Math.round(point.altitude)));
          }
        },
        (errMsg) => {
          setGpsError(errMsg);
          showToast(errMsg, 'error');
        },
        (warningMsg) => {
          setAccuracyWarning(warningMsg);
        }
      );

      showToast('⚡ GPS Ativo! Rastreamento de percurso iniciado.', 'success');
    } catch (err) {
      setGpsError('Permissão de GPS necessária para rastrear o percurso.');
      showToast('Permissão de localização negada.', 'error');
    }
  };

  const handlePauseTracking = () => {
    setIsPaused(!isPaused);
  };

  const handleFinishTracking = async () => {
    GpsService.stopTracking();
    setIsTracking(false);
    setIsPaused(false);

    const calculatedPace = distanceKm > 0 ? (elapsedSeconds / 60 / distanceKm).toFixed(2) : '0.00';
    const paceFormatted = `${Math.floor(calculatedPace)}'${Math.round((calculatedPace % 1) * 60)}"`;
    const calcSpeedKmh = distanceKm > 0 && elapsedSeconds > 0 ? Number((distanceKm / (elapsedSeconds / 3600)).toFixed(1)) : 0;
    const estCalories = Math.round(distanceKm * 65);

    const finishedAct = {
      sportId: 'running',
      title: 'Corrida com GPS Real',
      distanceKm,
      durationSeconds: elapsedSeconds,
      paceMinKm: paceFormatted,
      speedKmh: calcSpeedKmh,
      elevationM,
      calories: estCalories,
      routePolyline
    };

    // Save via ActivityService
    await ActivityService.saveActivity(userProfile.id, finishedAct);
    setCompletedActivityModal(finishedAct);
  };

  const formatTime = (secs) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (hrs > 0) return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
    return `${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentPace = distanceKm > 0 ? (elapsedSeconds / 60 / distanceKm).toFixed(2) : '0.00';
  const currentPaceFormatted = `${Math.floor(currentPace)}'${Math.round((currentPace % 1) * 60)}"`;
  const speedKmh = distanceKm > 0 && elapsedSeconds > 0 ? (distanceKm / (elapsedSeconds / 3600)).toFixed(1) : '0.0';
  const caloriesEstimated = Math.round(distanceKm * 65);

  const tileConfig = MapService.getTileConfig();

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Title Bar */}
      <div className="glass-card p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyan-400 animate-spin" style={{ animationDuration: '10s' }} />
            <h2 className="text-xl font-extrabold text-white tracking-wide">RASTREAMENTO GPS REAL DE ATIVIDADE</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Coleta de posições via HTML5 Geolocation API e mapa Leaflet.</p>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${isTracking && !isPaused ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`} />
          <span className="text-xs font-bold text-slate-300 uppercase">
            {isTracking ? (isPaused ? 'EM PAUSA' : 'GPS GRAVANDO ROTA') : 'PRONTO PARA INICIAR'}
          </span>
        </div>
      </div>

      {/* Warnings Banner */}
      {accuracyWarning && (
        <div className="glass-panel p-3.5 rounded-xl border border-amber-500/40 bg-amber-950/30 text-amber-300 text-xs font-bold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" /> {accuracyWarning}
        </div>
      )}

      {/* Main Map + Metrics Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Leaflet Map Canvas (8 Cols) */}
        <div className="lg:col-span-8 glass-card p-2 border border-cyan-500/30 relative h-[480px] rounded-3xl overflow-hidden shadow-2xl">
          
          <MapContainer
            center={[currentPosition.lat, currentPosition.lng]}
            zoom={16}
            scrollWheelZoom={true}
            style={{ width: '100%', height: '100%', borderRadius: '20px' }}
          >
            <TileLayer url={tileConfig.url} attribution={tileConfig.attribution} />
            
            <MapController position={currentPosition} mapMode={mapMode} />

            {routePolyline.length > 0 && (
              <Polyline positions={routePolyline} color="#00F2FE" weight={5} opacity={0.9} />
            )}

            <Marker position={[currentPosition.lat, currentPosition.lng]} icon={athleteIcon}>
              <Popup className="text-xs font-bold">Sua Localização GPS Atual</Popup>
            </Marker>
          </MapContainer>

          {/* Map Centering Mode Controls (Seguir Usuário / Mapa Livre / Voltar Pos) */}
          <div className="absolute top-4 right-4 z-[1000] flex items-center gap-2">
            <button
              onClick={() => setMapMode(mapMode === 'follow' ? 'free' : 'follow')}
              className={`glass-pill text-xs ${
                mapMode === 'follow' ? 'glass-pill-active' : 'bg-slate-900/90 text-slate-300'
              }`}
            >
              {mapMode === 'follow' ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              {mapMode === 'follow' ? 'Seguir Usuário' : 'Mapa Livre'}
            </button>

            <button
              onClick={() => setMapMode('follow')}
              className="p-2 rounded-full bg-slate-900/90 border border-white/20 text-cyan-400 hover:bg-white/20 transition"
              title="Voltar para Minha Posição"
            >
              <Crosshair className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Live Run Cockpit Panel (4 Cols) */}
        <div className="lg:col-span-4 glass-card p-6 border border-white/15 flex flex-col justify-between space-y-6 bg-gradient-to-b from-[#090e1a] via-[#0d162d] to-[#080d19]">
          
          <div className="space-y-4">
            
            {/* DISTANCE BIG STAT */}
            <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-cyan-950/20 text-center">
              <span className="text-[10px] font-extrabold text-cyan-400 uppercase tracking-widest block">DISTÂNCIA REAL</span>
              <div className="text-4xl font-black text-white font-mono mt-1">
                {distanceKm.toFixed(2)} <span className="text-base font-bold text-cyan-400">KM</span>
              </div>
            </div>

            {/* TIME & PACE */}
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">TEMPO</span>
                <span className="text-xl font-bold text-white font-mono">{formatTime(elapsedSeconds)}</span>
              </div>

              <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">RITMO (PACE)</span>
                <span className="text-xl font-bold text-cyan-300 font-mono">{currentPaceFormatted}</span>
              </div>
            </div>

            {/* SPEED, ELEVATION, CALORIES */}
            <div className="grid grid-cols-3 gap-2">
              <div className="glass-panel p-2.5 rounded-xl border border-white/10 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">VELOCIDADE</span>
                <span className="text-sm font-bold text-white font-mono">{speedKmh} km/h</span>
              </div>

              <div className="glass-panel p-2.5 rounded-xl border border-white/10 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">ELEVAÇÃO</span>
                <span className="text-sm font-bold text-purple-300 font-mono">+{elevationM} m</span>
              </div>

              <div className="glass-panel p-2.5 rounded-xl border border-white/10 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">CALORIAS</span>
                <span className="text-sm font-bold text-pink-400 font-mono">{caloriesEstimated}</span>
              </div>
            </div>

          </div>

          {/* CONTROLS (START / PAUSE / FINISH) */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            {!isTracking ? (
              <button
                onClick={handleStartTracking}
                className="w-full btn-primary py-3.5 text-base rounded-xl shadow-lg shadow-cyan-500/40"
              >
                <Play className="w-5 h-5 fill-current" /> INICIAR GPS REAL
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handlePauseTracking}
                  className="btn-ghost py-3 text-xs justify-center border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
                >
                  <Pause className="w-4 h-4" /> {isPaused ? 'RETOMAR' : 'PAUSAR'}
                </button>

                <button
                  onClick={handleFinishTracking}
                  className="btn-purple py-3 text-xs justify-center"
                >
                  <Square className="w-4 h-4 fill-current" /> FINALIZAR
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Summary Modal on Activity Finish */}
      {completedActivityModal && (
        <ActivitySummaryModal
          activity={completedActivityModal}
          onClose={() => setCompletedActivityModal(null)}
        />
      )}

    </div>
  );
};
