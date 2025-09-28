import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function IntroAnimation() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate("/app/home", { replace: true });
    }, 4000);
    return () => clearTimeout(t);
  }, [navigate]);

  const cx = 100;
  const cy = 100;
  const r = 70;
  const offset = 25;
  const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f9fafb",
      }}
    >
      <svg width="220" height="220" viewBox="0 0 200 200">
        {/* Dönmeli çember */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={r}
          stroke="#facc15"
          strokeWidth="6"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          style={{ transformOrigin: "50% 50%" }}
        />

        {/* MT yazısı */}
        <motion.text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fontSize="36"
          fontWeight="bold"
          fontFamily="Arial"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: 1,
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          fill="#111"
        >
          MT
        </motion.text>

        {/* Çemberin dışında, değmeden çizgiler */}
        {angles.map((angle, index) => {
          const rad = (angle * Math.PI) / 180;
          const x = cx + (r + offset) * Math.cos(rad);
          const y = cy + (r + offset) * Math.sin(rad);

          return (
            <motion.line
              key={index}
              x1={x}
              y1={y}
              x2={x}
              y2={y + 35} // çizgi uzunluğu
              stroke="#facc15"
              strokeWidth="4" // daha kalın çizgi
              strokeLinecap="round"
              initial={{ y: y - 40, opacity: 0 }}
              animate={{ y, opacity: [0, 1, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: index * 0.15,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
