import React, { useMemo } from "react";
import { generateQRCodeMatrix } from "@/lib/qrCode";

export default function QRCodeSVG({
  value,
  size = 200,
  level = "M",
  bgColor = "#ffffff",
  fgColor = "#000000",
  includeMargin = true,
  className = "",
}) {
  const { paths, moduleCount } = useMemo(() => {
    try {
      const qr = generateQRCodeMatrix(value || window.location.href);
      const count = qr.getModuleCount();
      const margin = includeMargin ? 4 : 0;
      const totalSize = count + margin * 2;
      
      let d = "";
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            const x = c + margin;
            const y = r + margin;
            // Draw a 1x1 module rect
            d += `M${x},${y}h1v1h-1z `;
          }
        }
      }

      return { paths: d, moduleCount: totalSize };
    } catch (e) {
      console.error("QR Code Error:", e);
      return { paths: "", moduleCount: 25 };
    }
  }, [value, includeMargin]);

  return (
    <svg
      viewBox={`0 0 ${moduleCount} ${moduleCount}`}
      width={size}
      height={size}
      className={`shape-rendering-crispEdges ${className}`}
      style={{ shapeRendering: "crispEdges" }}
    >
      <rect width="100%" height="100%" fill={bgColor} rx={moduleCount > 0 ? "1" : "0"} />
      <path d={paths} fill={fgColor} />
    </svg>
  );
}

