"use client";

import "mapbox-gl/dist/mapbox-gl.css";
import Map, { Marker, NavigationControl } from "react-map-gl/mapbox";
import { MapPin } from "lucide-react";

const HOTEL_COORDINATES = {
  longitude: 7.4315,
  latitude: 43.7384,
};

export function LocationMap() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  if (!token) {
    return (
      <div className="flex h-[360px] items-center justify-center rounded-3xl border border-white/15 bg-black/55 px-6 text-center text-sm text-zinc-300">
        Map token missing. Add NEXT_PUBLIC_MAPBOX_TOKEN in your environment to
        enable the live interactive map.
      </div>
    );
  }

  return (
    <div className="h-[360px] overflow-hidden rounded-3xl border border-white/15">
      <Map
        mapboxAccessToken={token}
        initialViewState={{
          longitude: HOTEL_COORDINATES.longitude,
          latitude: HOTEL_COORDINATES.latitude,
          zoom: 12,
        }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
      >
        <NavigationControl position="top-right" />
        <Marker
          longitude={HOTEL_COORDINATES.longitude}
          latitude={HOTEL_COORDINATES.latitude}
        >
          <div className="rounded-full border border-white/30 bg-amber-300 p-2 text-black shadow-lg">
            <MapPin className="h-4 w-4" />
          </div>
        </Marker>
      </Map>
    </div>
  );
}
