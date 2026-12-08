'use client'

import 'leaflet/dist/leaflet.css'

import {
  MapContainer,
  TileLayer,
  Polyline,
} from 'react-leaflet'

import type { LatLngTuple } from 'leaflet'

type Route = {
  slug: string
  coordinates: LatLngTuple[]
}

const center: LatLngTuple = [45.437, 12.335]

export default function RouteMap({
  routes,
}: {
  routes: Route[]
}) {
  return (
    <MapContainer
      center={center}
      zoom={11}
      className="h-[700px] w-full rounded-[32px]"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {routes.map((route) => (
        <Polyline
          key={route.slug}
          positions={route.coordinates}
          pathOptions={{
            color: '#22d3ee',
            weight: 5,
          }}
        />
      ))}
    </MapContainer>
  )
}