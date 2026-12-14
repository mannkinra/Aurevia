import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Requirement 6: useRef & useEffect for 3rd-party Leaflet DOM integration
export const LeafletMap = ({ items = [], singleItem = null, height = '380px' }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Default Bathinda center coordinates
    const defaultCenter = singleItem?.coordinates || [30.2110, 74.9455];
    const defaultZoom = singleItem ? 14 : 12;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: defaultZoom,
        scrollWheelZoom: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;

    markersLayer.clearLayers();

    const displayItems = singleItem ? [singleItem] : items;
    const validItems = displayItems.filter(
      item => item.coordinates && Array.isArray(item.coordinates) && item.coordinates.length === 2
    );

    validItems.forEach(item => {
      const isDestination = item.type === 'destination';
      const isEatery = item.type === 'eatery';
      const pinColor = isDestination ? '#0ea5e9' : (isEatery ? '#f59e0b' : '#10b981');
      const iconClass = isDestination ? 'fas fa-landmark' : (isEatery ? 'fas fa-utensils' : 'fas fa-hiking');

      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div style="background: ${pinColor}; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3); border: 2px solid white;">
            <i class="${iconClass}" style="font-size: 14px;"></i>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const popupContent = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 180px;">
          <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 90px; object-fit: cover; border-radius: 6px; margin-bottom: 6px;" />
          <h4 style="margin: 0 0 2px; font-size: 0.95rem; font-weight: 700; color: #0b132b;">${item.name}</h4>
          <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 6px;">${item.category} • ⭐ ${item.rating}</div>
          <a href="/details/${encodeURIComponent(item.id)}" style="display: block; text-align: center; background: #0ea5e9; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; text-decoration: none;">View Spot</a>
        </div>
      `;

      L.marker(item.coordinates, { icon: customIcon })
        .bindPopup(popupContent)
        .addTo(markersLayer);
    });

    if (validItems.length > 1) {
      const bounds = L.latLngBounds(validItems.map(i => i.coordinates));
      map.fitBounds(bounds, { padding: [40, 40] });
    } else if (validItems.length === 1) {
      map.setView(validItems[0].coordinates, 14);
    }

    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      // Map cleanup on unmount
    };
  }, [items, singleItem]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapContainerRef}
      style={{
        height,
        width: '100%',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        zIndex: 1
      }}
    />
  );
};
