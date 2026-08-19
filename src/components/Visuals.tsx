import { motion } from 'framer-motion';

export const TriangularVisual = ({ n }: { n: number }) => {
  const rows = [];
  let dotCount = 0;
  for (let i = 1; i <= n; i++) {
    const dots = [];
    for (let j = 0; j < i; j++) {
      dots.push(
        <motion.div
          key={`dot-${dotCount}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: dotCount * 0.1, duration: 0.3 }}
          className="w-6 h-6 rounded-full bg-bl-indigo m-1"
        />
      );
      dotCount++;
    }
    rows.push(
      <div key={`row-${i}`} className="flex justify-center">
        {dots}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[200px]">
      {rows}
      <div className="mt-4 font-bold text-bl-navy text-xl">{dotCount}</div>
    </div>
  );
};

export const SquareVisual = ({ n }: { n: number }) => {
  const grid = [];
  let dotCount = 0;
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      row.push(
        <motion.div
          key={`dot-${dotCount}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: dotCount * 0.05, duration: 0.3 }}
          className="w-6 h-6 rounded-full bg-bl-green m-1"
        />
      );
      dotCount++;
    }
    grid.push(
      <div key={`row-${i}`} className="flex">
        {row}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[200px]">
      <div className="flex flex-col">{grid}</div>
      <div className="mt-4 font-bold text-bl-navy text-xl">{n * n}</div>
    </div>
  );
};

export const CubeVisual = ({ n }: { n: number }) => {
  // Simple 2D isometric projection using SVG
  const s = 15; // scale
  const dx = Math.cos(Math.PI / 6) * s;
  const dy = Math.sin(Math.PI / 6) * s;
  
  const cubes = [];
  let count = 0;

  for (let z = 0; z < n; z++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        // Isometric projection
        const px = (x - y) * dx;
        const py = (x + y) * dy - (z * s * 1.2);
        
        cubes.push(
          <motion.g
            key={`cube-${count}`}
            initial={{ opacity: 0, y: py - 20 }}
            animate={{ opacity: 1, y: py }}
            transition={{ delay: count * 0.02, duration: 0.3 }}
            transform={`translate(${px}, ${py})`}
          >
            {/* Top face */}
            <path d={`M 0 0 L ${dx} ${dy} L 0 ${2*dy} L ${-dx} ${dy} Z`} fill="#818cf8" stroke="#4f46e5" strokeWidth="0.5"/>
            {/* Left face */}
            <path d={`M ${-dx} ${dy} L 0 ${2*dy} L 0 ${2*dy + s} L ${-dx} ${dy + s} Z`} fill="#6366f1" stroke="#4f46e5" strokeWidth="0.5"/>
            {/* Right face */}
            <path d={`M 0 ${2*dy} L ${dx} ${dy} L ${dx} ${dy + s} L 0 ${2*dy + s} Z`} fill="#4f46e5" stroke="#4f46e5" strokeWidth="0.5"/>
          </motion.g>
        );
        count++;
      }
    }
  }

  // Actually the loop order (x, y, z) already handles back-to-front generally well
  // Let's just use the loop order as it is built back-to-front

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[250px]">
      <svg width="200" height="200" viewBox="-100 -100 200 200" className="overflow-visible">
        {cubes}
      </svg>
      <div className="mt-4 font-bold text-bl-navy text-xl">{n * n * n}</div>
    </div>
  );
};

export const HexagonalVisual = ({ n }: { n: number }) => {
  // Hexagonal centered numbers
  const dots = [];
  let count = 0;
  
  // Center dot
  dots.push(
    <motion.circle
      key="dot-0"
      cx="0"
      cy="0"
      r="4"
      fill="#ff7f50"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
    />
  );
  count++;

  const s = 15; // spacing
  
  for (let ring = 1; ring < n; ring++) {
    for (let side = 0; side < 6; side++) {
      for (let step = 0; step < ring; step++) {
        // Angle of current corner
        const angle1 = (side * Math.PI) / 3;
        const angle2 = ((side + 1) * Math.PI) / 3;
        
        const r = ring * s;
        
        const x1 = Math.cos(angle1) * r;
        const y1 = Math.sin(angle1) * r;
        
        const x2 = Math.cos(angle2) * r;
        const y2 = Math.sin(angle2) * r;
        
        // Interpolate along the edge
        const t = step / ring;
        const px = x1 * (1 - t) + x2 * t;
        const py = y1 * (1 - t) + y2 * t;
        
        dots.push(
          <motion.circle
            key={`dot-${count}`}
            cx={px}
            cy={py}
            r="4"
            fill={ring === n - 1 ? "#ffd700" : "#ff7f50"} // highlight latest ring
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: count * 0.05, duration: 0.3 }}
          />
        );
        count++;
      }
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[200px]">
      <svg width="200" height="200" viewBox="-100 -100 200 200" className="overflow-visible">
        {dots}
      </svg>
      <div className="mt-4 font-bold text-bl-navy text-xl">{count}</div>
    </div>
  );
};
