"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Circle, CircleMarker, Popup, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import "leaflet/dist/leaflet.css";
import { serviceZones, MAP_CENTER, SERVICE_RADIUS_MILES } from "@/content/service-area";

// Convert miles to meters for Leaflet
const milesToMeters = (mi: number) => mi * 1609.34;

// Custom HTML marker for primary cities — brand mauve pin
function createBrandIcon(label: string) {
  return L.divIcon({
    className: "area-marker",
    html: `
      <div style="
        background: #926D8C;
        color: white;
        border: 2px solid white;
        border-radius: 12px 12px 12px 4px;
        padding: 6px 10px;
        font-family: system-ui, sans-serif;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(46, 36, 56, 0.25);
        white-space: nowrap;
        transform: translate(-50%, -100%);
        position: relative;
      ">${label}</div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function FitBounds() {
  const map = useMap();
  useEffect(() => {
    const center = L.latLng(MAP_CENTER.lat, MAP_CENTER.lng);
    map.setView(center, 10);
    // Strip the default Ukrainian-flag prefix from Leaflet attribution.
    if (map.attributionControl) {
      map.attributionControl.setPrefix(false);
    }
  }, [map]);
  return null;
}

export function ServiceAreaMap() {
  return (
    <div className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden border border-border bg-accent-beige-soft">
      <MapContainer
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        zoom={10}
        scrollWheelZoom={false}
        zoomControl={true}
        attributionControl={true}
        style={{ height: "100%", width: "100%", background: "#F4EDE5" }}
      >
        <FitBounds />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />

        {/* service radius from base */}
        <Circle
          center={[MAP_CENTER.lat, MAP_CENTER.lng]}
          radius={milesToMeters(SERVICE_RADIUS_MILES)}
          pathOptions={{
            color: "#926D8C",
            weight: 1.5,
            fillColor: "#926D8C",
            fillOpacity: 0.06,
            dashArray: "8 6",
          }}
        />

        {/* Primary-city zones */}
        {serviceZones
          .filter((z) => z.tier === "primary")
          .map((z) => (
            <Circle
              key={`zone-${z.name}`}
              center={[z.geo.lat, z.geo.lng]}
              radius={milesToMeters(z.radiusMiles ?? 3)}
              pathOptions={{
                color: "#5E4659",
                weight: 1,
                fillColor: "#926D8C",
                fillOpacity: 0.18,
              }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold mb-1">{z.name}, ST</div>
                  {z.href && (
                    <Link href={z.href} className="text-[#926D8C] underline text-xs">
                      View {z.name} cleaning page →
                    </Link>
                  )}
                </div>
              </Popup>
            </Circle>
          ))}

        {/* Neighborhood markers (smaller circles) */}
        {serviceZones
          .filter((z) => z.tier === "neighborhood")
          .map((z) => (
            <CircleMarker
              key={`nb-${z.name}`}
              center={[z.geo.lat, z.geo.lng]}
              radius={5}
              pathOptions={{
                color: "#2D2438",
                weight: 1.5,
                fillColor: "#E8DDD4",
                fillOpacity: 0.9,
              }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold">{z.name}</div>
                  <div className="text-xs text-gray-500">neighborhood</div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        {/* Primary-city pin labels */}
        {serviceZones
          .filter((z) => z.tier === "primary")
          .map((z) => (
            <Marker
              key={`pin-${z.name}`}
              position={[z.geo.lat, z.geo.lng]}
              icon={createBrandIcon(z.name)}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold mb-1">{z.name}, ST</div>
                  {z.href && (
                    <Link href={z.href} className="text-[#926D8C] underline text-xs">
                      Cleaning in {z.name} →
                    </Link>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      <div className="absolute top-4 left-4 bg-bg/95 backdrop-blur-sm rounded-md px-4 py-3 border border-border shadow-sm pointer-events-none">
        <p className="text-[10px] uppercase tracking-[0.14em] text-brand-deep font-semibold mb-1">Service coverage</p>
        <p className="text-[13px] font-medium">30-mile radius · Your City + the region + South King</p>
      </div>

      <div className="absolute bottom-4 left-4 bg-bg/95 backdrop-blur-sm rounded-md px-4 py-3 border border-border shadow-sm pointer-events-none">
        <div className="flex items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full" style={{ background: "#926D8C", opacity: 0.5 }} />
            Primary city
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-accent-beige border border-accent-plum" />
            Neighborhood
          </span>
        </div>
      </div>
    </div>
  );
}
