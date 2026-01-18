'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import './AnimatedBeams.css';

// Theme-aware colors
const getThemeColors = (isDark: boolean) => ({
  gridLineColor: isDark ? 'rgba(82, 113, 255, 0.08)' : 'rgba(180, 180, 180, 0.12)',
  beamColor: isDark ? 'rgba(82, 113, 255, 0.9)' : 'rgba(82, 113, 255, 0.8)',
  focalPointColor: isDark ? 'rgba(82, 113, 255, 0.2)' : 'rgba(100, 100, 100, 0.15)',
});

interface AnimatedBeamsProps {
  gridLineColor?: string;
  beamColor?: string;
  focalPointColor?: string;
  gridSize?: number;
}

const AnimatedBeams: React.FC<AnimatedBeamsProps> = ({
  gridSize = 240,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isDark, setIsDark] = useState(false);

  // Detect theme changes
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkTheme();
    
    // Observe class changes on html element
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  // Get theme-aware colors
  const { gridLineColor, beamColor, focalPointColor } = getThemeColors(isDark);

  // Animation timing constants - SLOWER and more deliberate
  const BEAM_TRAVEL_TIME = 2.5;    // Time for beam to travel
  const ABSORB_FADE_TIME = 0.8;    // Time for beam to fade into focal point
  const PAUSE_AFTER_ABSORB = 1.0;  // Pause at focal point after absorption
  const PHASE_DURATION = BEAM_TRAVEL_TIME + ABSORB_FADE_TIME + PAUSE_AFTER_ABSORB; // ~4.3s per phase
  
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const gridData = useMemo(() => {
    if (dimensions.width === 0 || dimensions.height === 0) {
      return { horizontalLines: [], verticalLines: [], focalPoints: [], beamSegments: [], cycleDuration: 20 };
    }

    const horizontalLines: number[] = [];
    const verticalLines: number[] = [];
    const focalPoints: { x: number; y: number }[] = [];

    interface BeamSegment {
      type: 'horizontal' | 'vertical';
      phase: 'absorb' | 'release';
      x: number;
      y: number;
      length: number;
      travelDistance: number;
      delay: number;
    }
    const beamSegments: BeamSegment[] = [];

    // Generate line positions
    for (let y = 0; y <= dimensions.height + gridSize; y += gridSize) {
      if (y <= dimensions.height) horizontalLines.push(y);
    }

    for (let x = 0; x <= dimensions.width + gridSize; x += gridSize) {
      if (x <= dimensions.width) verticalLines.push(x);
    }

    // Generate focal points
    for (const y of horizontalLines) {
      for (const x of verticalLines) {
        focalPoints.push({ x, y });
      }
    }

    // Full cycle for 4 phases with generous spacing
    // Phase 1: Absorb from LEFT
    // Phase 2: Release to RIGHT (after significant pause)
    // Phase 3: Absorb from TOP  
    // Phase 4: Release to BOTTOM (after significant pause)
    const CYCLE_DURATION = PHASE_DURATION * 4 + 4; // ~21s full cycle

    for (let yIdx = 0; yIdx < horizontalLines.length; yIdx++) {
      const y = horizontalLines[yIdx];

      for (let xIdx = 0; xIdx < verticalLines.length; xIdx++) {
        const x = verticalLines[xIdx];

        // Much better staggering - larger delays between focal points
        // Use prime numbers to avoid synchronization
        const focalOffset = (xIdx * 2.3 + yIdx * 3.1) % CYCLE_DURATION;

        // Phase 1: ABSORB from LEFT
        // Beam travels from left neighbor TO this focal point
        if (xIdx > 0) {
          const prevX = verticalLines[xIdx - 1];
          const segmentLength = x - prevX;
          const beamLength = Math.min(45, segmentLength * 0.3);
          beamSegments.push({
            type: 'horizontal',
            phase: 'absorb',
            x: prevX,
            y: y,
            length: beamLength,
            travelDistance: segmentLength - beamLength,
            delay: focalOffset, // Phase 1 starts at 0
          });
        }

        // Phase 2: RELEASE to RIGHT
        // Beam starts at this focal point, travels to right neighbor
        // Starts AFTER absorb completes + pause
        if (xIdx < verticalLines.length - 1) {
          const nextX = verticalLines[xIdx + 1];
          const segmentLength = nextX - x;
          const beamLength = Math.min(45, segmentLength * 0.3);
          beamSegments.push({
            type: 'horizontal',
            phase: 'release',
            x: x,
            y: y,
            length: beamLength,
            travelDistance: segmentLength - beamLength,
            delay: focalOffset + PHASE_DURATION + 1, // After phase 1 + extra pause
          });
        }

        // Phase 3: ABSORB from TOP
        // Beam travels from top neighbor TO this focal point
        if (yIdx > 0) {
          const prevY = horizontalLines[yIdx - 1];
          const segmentLength = y - prevY;
          const beamLength = Math.min(45, segmentLength * 0.3);
          beamSegments.push({
            type: 'vertical',
            phase: 'absorb',
            x: x,
            y: prevY,
            length: beamLength,
            travelDistance: segmentLength - beamLength,
            delay: focalOffset + (PHASE_DURATION + 1) * 2, // After phase 2
          });
        }

        // Phase 4: RELEASE to BOTTOM
        // Beam starts at this focal point, travels to bottom neighbor
        if (yIdx < horizontalLines.length - 1) {
          const nextY = horizontalLines[yIdx + 1];
          const segmentLength = nextY - y;
          const beamLength = Math.min(45, segmentLength * 0.3);
          beamSegments.push({
            type: 'vertical',
            phase: 'release',
            x: x,
            y: y,
            length: beamLength,
            travelDistance: segmentLength - beamLength,
            delay: focalOffset + (PHASE_DURATION + 1) * 3, // After phase 3 + extra pause
          });
        }
      }
    }

    return { horizontalLines, verticalLines, focalPoints, beamSegments, cycleDuration: CYCLE_DURATION };
  }, [dimensions, gridSize, PHASE_DURATION]);

  if (dimensions.width === 0 || dimensions.height === 0) {
    return <div ref={containerRef} className="animated-beams-container" />;
  }

  const { horizontalLines, verticalLines, focalPoints, beamSegments, cycleDuration } = gridData;

  return (
    <div ref={containerRef} className="animated-beams-container">
      <svg
        width={dimensions.width}
        height={dimensions.height}
        className="animated-beams-svg"
      >
        <defs>
          {/* Subtle glow filter */}
          <filter id="beamGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Horizontal beam gradient */}
          <linearGradient id="beamH" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={beamColor} stopOpacity="0.1" />
            <stop offset="25%" stopColor={beamColor} stopOpacity="0.9" />
            <stop offset="50%" stopColor={beamColor} stopOpacity="1" />
            <stop offset="75%" stopColor={beamColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={beamColor} stopOpacity="0.1" />
          </linearGradient>

          {/* Vertical beam gradient */}
          <linearGradient id="beamV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={beamColor} stopOpacity="0.1" />
            <stop offset="25%" stopColor={beamColor} stopOpacity="0.9" />
            <stop offset="50%" stopColor={beamColor} stopOpacity="1" />
            <stop offset="75%" stopColor={beamColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={beamColor} stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Static grid - horizontal lines */}
        {horizontalLines.map((y, index) => (
          <line
            key={`grid-h-${index}`}
            x1={0}
            y1={y}
            x2={dimensions.width}
            y2={y}
            stroke={gridLineColor}
            strokeWidth="1"
          />
        ))}

        {/* Static grid - vertical lines */}
        {verticalLines.map((x, index) => (
          <line
            key={`grid-v-${index}`}
            x1={x}
            y1={0}
            x2={x}
            y2={dimensions.height}
            stroke={gridLineColor}
            strokeWidth="1"
          />
        ))}

        {/* Animated beams */}
        {beamSegments.map((segment, index) => (
          <rect
            key={`beam-${index}`}
            className={`beam-${segment.type}`}
            x={segment.type === 'horizontal' ? segment.x : segment.x - 0.5}
            y={segment.type === 'horizontal' ? segment.y - 0.5 : segment.y}
            width={segment.type === 'horizontal' ? segment.length : 1}
            height={segment.type === 'horizontal' ? 1 : segment.length}
            fill={segment.type === 'horizontal' ? 'url(#beamH)' : 'url(#beamV)'}
            filter="url(#beamGlow)"
            style={{
              '--travel-distance': `${segment.travelDistance}px`,
              animationDelay: `${segment.delay}s`,
              animationDuration: `${cycleDuration}s`,
            } as React.CSSProperties}
          />
        ))}

        {/* Focal points */}
        {focalPoints.map((point, index) => (
          <g key={`focal-${index}`}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill="none"
              stroke={focalPointColor}
              strokeWidth="1"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="1.5"
              fill={focalPointColor}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default AnimatedBeams;
