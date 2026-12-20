"use client";

import { useEffect, useRef, useState } from "react";
import { Map, Marker, NavigationControl, setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

const styleUrl = "https://tiles.openfreemap.org/styles/liberty";
const terrainTiles = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";

export function PlaceMap({ lat, lon, label, lang }: { lat: number; lon: number; label: string; lang: "ar" | "en" }) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const [failed, setFailed] = useState(false);
  const ar = lang === "ar";

  useEffect(() => {
    if (!host.current) return;
    let map: Map;
    try {
      map = new Map({
        container: host.current,
        style: styleUrl,
        center: [lon, lat],
        zoom: 16,
        pitch: 0,
        attributionControl: { compact: true },
      });
    } catch {
      setFailed(true);
      return;
    }
    mapRef.current = map;
    map.addControl(new NavigationControl({ visualizePitch: true }), "top-left");
    new Marker({ color: "#1e97ea" }).setLngLat([lon, lat]).addTo(map);
    map.on("error", (event) => {
      const message = String(event.error?.message || "");
      if (!map.isStyleLoaded() && /style|Failed to fetch|AJAX/i.test(message)) setFailed(true);
    });
    map.on("load", () => {
      setFailed(false);
      if (!map.getSource("terrain")) {
        map.addSource("terrain", {
          type: "raster-dem",
          tiles: [terrainTiles],
          encoding: "terrarium",
          tileSize: 256,
          maxzoom: 15,
        });
      }
      if (!map.getLayer("psf-buildings") && map.getSource("openmaptiles")) {
        map.addLayer({
          id: "psf-buildings",
          source: "openmaptiles",
          "source-layer": "building",
          type: "fill-extrusion",
          minzoom: 14,
          paint: {
            "fill-extrusion-color": "#d7e8f5",
            "fill-extrusion-height": ["coalesce", ["get", "render_height"], 8],
            "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
            "fill-extrusion-opacity": 0.85,
          },
        });
      }
    });
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [lat, lon]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const apply = () => {
      if (mode === "3d") {
        if (map.getSource("terrain")) map.setTerrain({ source: "terrain", exaggeration: 1.15 });
        map.easeTo({ pitch: 58, bearing: -18, duration: 700 });
        if (map.getLayer("psf-buildings")) map.setLayoutProperty("psf-buildings", "visibility", "visible");
      } else {
        map.setTerrain(null);
        map.easeTo({ pitch: 0, bearing: 0, duration: 700 });
        if (map.getLayer("psf-buildings")) map.setLayoutProperty("psf-buildings", "visibility", "none");
      }
    };
    if (map.isStyleLoaded()) apply();
    else map.once("load", apply);
  }, [mode]);

  return (
    <div className="place-map">
      <div className="place-map-modes no-print" role="group" aria-label={ar ? "طريقة عرض الخريطة" : "Map view"}>
        <button className={mode === "2d" ? "btn" : "btn gold"} type="button" aria-pressed={mode === "2d"} onClick={() => setMode("2d")}>
          {ar ? "خريطة ثنائية" : "2D map"}
        </button>
        <button className={mode === "3d" ? "btn" : "btn gold"} type="button" aria-pressed={mode === "3d"} onClick={() => setMode("3d")}>
          {ar ? "خريطة ثلاثية" : "3D map"}
        </button>
      </div>
      {failed && <p className="note">{ar ? "تعذّر تحميل الخريطة الآن. يمكن فتح الموقع من خرائط الجهاز." : "The map could not load. You can still open the place in device maps."}</p>}
      <div ref={host} className="place-map-canvas" role="img" aria-label={label} />
      <p className="muted">{ar ? "الخريطة من OpenFreeMap وOpenStreetMap. العرض الثلاثي يميل المشهد ويظهر التضاريس والمباني المتوفرة." : "Map data from OpenFreeMap and OpenStreetMap. The 3D view tilts the scene and shows available terrain and buildings."}</p>
    </div>
  );
}
