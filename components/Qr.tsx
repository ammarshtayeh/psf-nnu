"use client";

import { useEffect, useState } from "react";

export function Qr({ value }: { value: string }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    let alive = true;
    import("qrcode")
      .then((QR) =>
        QR.toDataURL(value, {
          margin: 1,
          width: 168,
          color: { dark: "#123f35", light: "#ffffff" },
        }),
      )
      .then((url) => {
        if (alive) setSrc(url);
      })
      .catch(() => {
        if (alive) setSrc("");
      });
    return () => {
      alive = false;
    };
  }, [value]);

  if (!src) return <span className="qr-slot" />;
  return <img className="qr" src={src} alt="" />;
}
