import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import L from 'leaflet';
import {
  MapPin,
  Shield,
  Radio,
  AlertTriangle,
  Send,
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
  Compass,
  Crosshair,
  Truck,
  Eye,
  Navigation,
  ZoomIn,
  ZoomOut,
  Maximize2
} from 'lucide-react';
import { ThreatLevel } from '../types';

// Real accurate Chandigarh coordinates for each drop sector
const REAL_CHANDIGARH_ZONES = [
  {
    id: 'zone-01',
    sector: 'Sector 25 / PU West Campus',
    name: 'Botanical Garden Gate 2 & PU Perimeter',
    lat: 30.7602,
    lng: 76.7645,
    threatLevel: 'CRITICAL' as ThreatLevel,
    incidentCount: 12,
    aiForecastProbability: 88,
    recommendedPatrol: 'Deploy PCR Van #09 & Special Narcotics QRT at Botanical Garden Gate 2. Peak drop window: 01:30 AM - 03:00 AM IST.',
    landmarks: ['Botanical Garden Rear Boundary', 'PU Gate No. 2', 'Sector 25 Park Corner'],
    recentActivity: 'Telegram channel "ICE_VAULT_TRI" flagged 4 dead-drop handoffs in previous 48 hours.',
  },
  {
    id: 'zone-02',
    sector: 'Sector 35-C Hotel Corridor',
    name: 'Kisan Bhawan & Rear Service Lane',
    lat: 30.7225,
    lng: 76.7682,
    threatLevel: 'CRITICAL' as ThreatLevel,
    incidentCount: 9,
    aiForecastProbability: 79,
    recommendedPatrol: 'Unmarked Intercept Team & ANTF static watch near Kisan Bhawan Parking. Monitor delivery scooters.',
    landmarks: ['Kisan Bhawan Back Alley', 'Aroma-35 connecting roundabout', 'Public Parking Node'],
    recentActivity: 'Session chat transcript mentions "parcel taped under electrical transformer box".',
  },
  {
    id: 'zone-03',
    sector: 'Industrial Area Phase 1',
    name: 'Godown Corridor near Tribune Chowk',
    lat: 30.7065,
    lng: 76.8025,
    threatLevel: 'HIGH' as ThreatLevel,
    incidentCount: 7,
    aiForecastProbability: 64,
    recommendedPatrol: 'Night highway patrol checkpoint on Tribune Chowk flyover exit towards Panchkula.',
    landmarks: ['Phase-1 Cargo Warehouses', 'Tribune Chowk Underpass', 'Railway Siding'],
    recentActivity: 'Pharma Tramadol bulk consignment transfer suspected.',
  },
  {
    id: 'zone-04',
    sector: 'Chandigarh IT Park / Kishangarh',
    name: 'Sukhna Choe Bridge & Kishangarh Forest Turn',
    lat: 30.7265,
    lng: 76.8395,
    threatLevel: 'HIGH' as ThreatLevel,
    incidentCount: 6,
    aiForecastProbability: 58,
    recommendedPatrol: 'Mobile PCR intercept along Kishangarh forest road after 02:00 AM IST.',
    landmarks: ['DLF IT Park Tower 2 Rear', 'Kishangarh Forest Trail Entry', 'Sukhna Choe culvert'],
    recentActivity: 'High-grade hydroponic cannabis distribution linked to university couriers.',
  },
  {
    id: 'zone-05',
    sector: 'Sector 22 Market & Aroma Chowk',
    name: 'Sector 22 Mobile Market Corridor',
    lat: 30.7320,
    lng: 76.7760,
    threatLevel: 'MEDIUM' as ThreatLevel,
    incidentCount: 5,
    aiForecastProbability: 45,
    recommendedPatrol: 'Foot patrol in inner market corridors & CCTV monitoring at 22-Aroma intersection.',
    landmarks: ['Aroma Hotel Roundabout', 'Sector 22-B Market Alley', 'Sub-Post Office Lane'],
    recentActivity: 'Mule bank account cash withdrawals flagged near ATM cluster.',
  },
  {
    id: 'zone-06',
    sector: 'Sector 17 ISBT & Plaza Node',
    name: 'Sector 17 Central Plaza & City Bus Stand',
    lat: 30.7405,
    lng: 76.7815,
    threatLevel: 'MEDIUM' as ThreatLevel,
    incidentCount: 4,
    aiForecastProbability: 38,
    recommendedPatrol: 'Stationary picket at ISBT entry gate and baggage scanner watch.',
    landmarks: ['ISBT Sector 17 Depot', 'Neelam Cinema Corridor', 'Fountain Plaza'],
    recentActivity: 'Inter-state courier transit point between Delhi and Himachal.',
  }
];

export const DropZoneHeatmap: React.FC = () => {
  const { dispatchPCRVan, officer } = useStore();
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const circlesRef = useRef<{ [key: string]: L.Circle }>({});

  const [selectedZoneId, setSelectedZoneId] = useState<string>('zone-01');
  const [filterCriticalOnly, setFilterCriticalOnly] = useState<boolean>(false);
  const [pcrDispatched, setPcrDispatched] = useState<boolean>(false);

  const selectedZone = REAL_CHANDIGARH_ZONES.find((z) => z.id === selectedZoneId) || REAL_CHANDIGARH_ZONES[0];

  // Initialize Real Leaflet Map of Chandigarh
  useEffect(() => {
    if (!mapRef.current) return;
    if (leafletMapRef.current) return; // already initialized

    // Center on Chandigarh: [30.7333, 76.7794]
    const map = L.map(mapRef.current, {
      center: [30.735, 76.78],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    leafletMapRef.current = map;

    // Dark Noir CartoDB Tile Layer (High contrast, beautiful dark theme)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Custom Zoom Controls placed top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Update Markers & Threat Circles on Map
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    // Clear previous markers & circles
    Object.keys(markersRef.current).forEach((k) => markersRef.current[k]?.remove());
    Object.keys(circlesRef.current).forEach((k) => circlesRef.current[k]?.remove());
    markersRef.current = {};
    circlesRef.current = {};

    REAL_CHANDIGARH_ZONES.forEach((zone) => {
      if (filterCriticalOnly && zone.threatLevel !== 'CRITICAL') return;

      const isCritical = zone.threatLevel === 'CRITICAL';
      const isSelected = zone.id === selectedZoneId;

      // Custom Brutalist Tactical Marker Icon
      const customIcon = L.divIcon({
        className: 'custom-tactical-marker',
        html: `
          <div style="
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          ">
            <div style="
              position: absolute;
              width: ${isSelected ? '36px' : '26px'};
              height: ${isSelected ? '36px' : '26px'};
              border-radius: 50%;
              background: ${isCritical ? '#C81E1E' : '#FFD100'};
              opacity: 0.4;
              animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
            "></div>
            <div style="
              width: ${isSelected ? '28px' : '22px'};
              height: ${isSelected ? '28px' : '22px'};
              background: ${isSelected ? '#FFFFFF' : isCritical ? '#C81E1E' : '#FFD100'};
              color: #000000;
              border: 2px solid #000000;
              font-family: monospace;
              font-weight: 900;
              font-size: 11px;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 2px 2px 0px #000000;
              transition: all 0.2s ease;
            ">
              ${zone.incidentCount}
            </div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([zone.lat, zone.lng], { icon: customIcon }).addTo(map);

      // Threat Radius Circle
      const circle = L.circle([zone.lat, zone.lng], {
        radius: isCritical ? 650 : 450,
        color: isCritical ? '#C81E1E' : '#FFD100',
        weight: 1.5,
        fillColor: isCritical ? '#8B0000' : '#FFD100',
        fillOpacity: isSelected ? 0.25 : 0.12,
      }).addTo(map);

      // Bind tactical popup
      marker.bindPopup(`
        <div style="
          background: #0A0A0A;
          color: #F5F5F0;
          border: 2px solid ${isCritical ? '#C81E1E' : '#FFD100'};
          padding: 8px;
          font-family: monospace;
          font-size: 11px;
          box-shadow: 3px 3px 0px #000000;
        ">
          <div style="font-weight: 800; color: #FFD100; margin-bottom: 4px;">
            ${zone.sector}
          </div>
          <div style="color: #CCCCCC; margin-bottom: 4px;">
            ${zone.name}
          </div>
          <div style="font-size: 10px; color: ${isCritical ? '#FF4D4D' : '#22C55E'}; font-weight: bold;">
            ${zone.threatLevel} THREAT • AI FORECAST: ${zone.aiForecastProbability}%
          </div>
        </div>
      `);

      marker.on('click', () => {
        setSelectedZoneId(zone.id);
      });

      markersRef.current[zone.id] = marker;
      circlesRef.current[zone.id] = circle;
    });
  }, [filterCriticalOnly, selectedZoneId]);

  // Pan to selected zone when changed
  const handleSelectZone = (zone: typeof REAL_CHANDIGARH_ZONES[0]) => {
    setSelectedZoneId(zone.id);
    if (leafletMapRef.current) {
      leafletMapRef.current.flyTo([zone.lat, zone.lng], 14, {
        animate: true,
        duration: 1.2,
      });
      const marker = markersRef.current[zone.id];
      if (marker) {
        marker.openPopup();
      }
    }
  };

  const handleDispatch = (zoneId: string) => {
    dispatchPCRVan(zoneId);
    setPcrDispatched(true);
    setTimeout(() => {
      setPcrDispatched(false);
    }, 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Clean Spacing */}
      <div className="bg-[#111111] border-2 border-black p-6 sm:p-7 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-[#C81E1E] border-2 border-black flex items-center justify-center text-white brutal-shadow-sm shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
              REAL CHANDIGARH GEOSPATIAL DROP-ZONE MAP
            </h2>
          </div>
          <p className="text-xs text-[#888888] font-mono mt-2">
            Live OpenStreetMap integration over Chandigarh UT: Panjab University, Madhya Marg, Sector 35, Industrial Area & IT Park.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setFilterCriticalOnly(!filterCriticalOnly)}
            className={`px-3.5 py-2 text-xs font-mono font-bold border-2 transition-all flex items-center space-x-2 cursor-pointer ${
              filterCriticalOnly
                ? 'bg-[#C81E1E] text-white border-black brutal-shadow-sm'
                : 'bg-[#1C1C1C] text-[#AAAAAA] border-[#333333] hover:text-white'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{filterCriticalOnly ? 'SHOWING CRITICAL ONLY' : 'FILTER CRITICAL HOTSPOTS'}</span>
          </button>
        </div>
      </div>

      {/* Main Map & Intelligence Forecast Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Real Leaflet Map of Chandigarh (7 Cols) */}
        <div className="lg:col-span-7 bg-[#111111] border-3 border-black brutal-shadow p-5 flex flex-col">
          <div className="flex items-center justify-between border-b-2 border-[#262626] pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#FFD100]" />
              <h3 className="font-mono font-extrabold text-sm text-[#F5F5F0]">
                REAL-TIME SECTOR GPS RADAR & ROAD INTERCEPT MAP
              </h3>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center space-x-1.5 bg-[#0D2413] px-2 py-0.5 border border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>LIVE OSM TILES (CHANDIGARH)</span>
            </span>
          </div>

          {/* Real Leaflet Map Container */}
          <div
            ref={mapRef}
            className="w-full h-[480px] border-2 border-[#2A2A2A] relative bg-[#0A0A0A] z-10"
          />

          {/* Sector Quick-Select Chips */}
          <div className="mt-4 pt-3 border-t border-[#262626]">
            <div className="text-[11px] font-mono text-[#888888] font-bold uppercase mb-2">
              QUICK ZOOM TO SECTOR CORRIDOR:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {REAL_CHANDIGARH_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => handleSelectZone(zone)}
                  className={`px-2.5 py-1 text-xs font-mono border transition-all cursor-pointer ${
                    selectedZone.id === zone.id
                      ? 'bg-[#FFD100] text-black border-black font-extrabold brutal-shadow-sm'
                      : 'bg-[#181818] text-[#CCCCCC] border-[#333333] hover:text-white hover:border-[#666666]'
                  }`}
                >
                  {zone.sector.split('/')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: AI Predictive Forecast & Patrol Dispatch (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* AI Forecast Card */}
          <div className="bg-[#111111] border-3 border-black brutal-shadow p-6 relative">
            <div className="flex items-start justify-between border-b-2 border-[#262626] pb-4 mb-4">
              <div>
                <span className="text-xs font-mono text-[#FFD100] uppercase font-bold tracking-widest block mb-1">
                  AI INTELLIGENCE FORECAST
                </span>
                <h3 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
                  {selectedZone.sector}
                </h3>
                <span className="text-sm font-mono text-[#888888] mt-1.5 block">
                  {selectedZone.name}
                </span>
              </div>

              <div className="text-right shrink-0">
                <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-[#C81E1E] leading-none">
                  {selectedZone.aiForecastProbability}%
                </div>
                <div className="text-xs font-mono text-[#FF8080] font-bold uppercase mt-1 tracking-wider">
                  DROP PROBABILITY
                </div>
              </div>
            </div>

            {/* GPS Geo Coordinates */}
            <div className="p-2 bg-[#0A0A0A] border border-[#222222] text-xs font-mono text-[#888888] flex items-center justify-between mb-3">
              <span>LAT: <strong className="text-white">{selectedZone.lat.toFixed(4)}° N</strong></span>
              <span>LNG: <strong className="text-white">{selectedZone.lng.toFixed(4)}° E</strong></span>
              <span className="text-emerald-400 font-bold">● ACCURATE GPS</span>
            </div>

            {/* Tactical Advisory Recommendation */}
            <div className="bg-[#1A1400] border-2 border-[#FFD100] p-3.5 mb-4 text-xs font-mono">
              <div className="text-[#FFD100] font-extrabold mb-1 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-[#FFD100]" />
                <span>RECOMMENDED TACTICAL DEPLOYMENT:</span>
              </div>
              <p className="text-[#EAEAE5] leading-relaxed">
                {selectedZone.recommendedPatrol}
              </p>
            </div>

            {/* Intercepted Landmarks & Geo Clues */}
            <div className="mb-4">
              <h4 className="text-xs font-mono font-bold text-[#AAAAAA] uppercase tracking-wider mb-2">
                INTERCEPTED CHAT LANDMARKS:
              </h4>
              <div className="space-y-1.5">
                {selectedZone.landmarks.map((lm, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-[#171717] border border-[#2A2A2A] text-xs font-mono text-[#CCCCCC] flex items-center space-x-2"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C81E1E] shrink-0" />
                    <span>{lm}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="p-3 bg-[#0A0A0A] border border-[#222222] text-xs font-mono mb-5">
              <span className="text-[#888888] font-bold block mb-1">INTERCEPT RECONNAISSANCE:</span>
              <p className="text-[#AAAAAA] leading-relaxed">{selectedZone.recentActivity}</p>
            </div>

            {/* One-Click PCR Van & QRT Dispatch Button */}
            <button
              onClick={() => handleDispatch(selectedZone.id)}
              className="w-full py-3.5 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Truck className="w-4 h-4 text-black" />
              <span>
                {pcrDispatched ? 'PCR VAN #09 DISPATCHED & LOGGED!' : `DISPATCH PCR VAN & NARCOTIC QRT TO ${selectedZone.sector.split('(')[0]}`}
              </span>
            </button>

            {pcrDispatched && (
              <div className="mt-2 text-center text-xs font-mono text-emerald-400 font-bold animate-pulse">
                ✓ Priority Dispatch logged to Section 65B Audit Trail & Control Room.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
