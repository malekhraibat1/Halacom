import { useState } from 'react';
import { Compass, Play, RotateCcw, SkipForward } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';
import earthImage from '../assets/images/earth_space_view_1798147262852.jpg';

interface EarthZoomHeroProps {
  content: SiteContent['earthZoom'];
  onComplete: () => void;
}

type ZoomState = 'space' | 'zooming' | 'arrived';

const EARTH_IMAGE = earthImage;

export function EarthZoomHero({ content, onComplete }: EarthZoomHeroProps) {
  const [zoomState, setZoomState] = useState<ZoomState>('space');

  const startJourney = () => {
    setZoomState('zooming');
    // Simulate smooth cinematic zoom duration before arrival
    setTimeout(() => {
      setZoomState('arrived');
      onComplete();
    }, 2800);
  };

  const skipAnimation = () => {
    setZoomState('arrived');
    onComplete();
  };

  const replayAnimation = () => {
    setZoomState('space');
  };

  return (
    <div className="relative w-full h-[85vh] sm:h-[90vh] bg-[#040906] overflow-hidden flex flex-col items-center justify-center">
      {/* Photorealistic Earth space background with smooth CSS zoom and pan towards Palestine / Middle East */}
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={EARTH_IMAGE}
          alt={content.earthTitle}
          loading="eager"
          className={`w-full h-full object-cover transition-transform duration-[2800ms] ease-out ${
            zoomState === 'zooming' || zoomState === 'arrived'
              ? 'scale-[2.4] translate-x-[12%] translate-y-[8%] filter brightness-110'
              : 'scale-100 translate-x-0 translate-y-0 animate-pulse'
          }`}
          style={{ animationDuration: '12s' }}
        />

        {/* Atmospheric vignette gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040906] via-black/40 to-black/60 pointer-events-none" />

        {/* Location radar pulse pin when arrived or zooming */}
        {(zoomState === 'zooming' || zoomState === 'arrived') && (
          <div className="absolute top-[48%] left-[53%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 pointer-events-none transition-opacity duration-1000">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-20 h-20 rounded-full bg-emerald-500/30 animate-ping" />
              <span className="absolute w-12 h-12 rounded-full bg-amber-400/40 animate-pulse" />
              <div className="w-5 h-5 rounded-full bg-amber-400 border-2 border-white shadow-xl shadow-black/80 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>
            <div className="mt-3 px-3 py-1.5 bg-emerald-950/90 border border-emerald-400/60 rounded-md shadow-2xl backdrop-blur-md text-emerald-200 text-xs font-semibold whitespace-nowrap">
              📍 فلسطين · الخليل · دورا (شركة الحلا الزراعية)
            </div>
          </div>
        )}
      </div>

      {/* Cinematic HUD overlay */}
      <div className="relative z-20 max-w-4xl mx-auto px-5 text-center text-white mt-auto pb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/85 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-medium mb-4 backdrop-blur-md">
          <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{content.earthTitle}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-balance drop-shadow-lg">
          {zoomState === 'arrived' ? content.zoomMessage : content.earthTitle}
        </h1>

        <p className="text-sm sm:text-base text-emerald-100/90 max-w-xl mx-auto mb-8 leading-relaxed drop-shadow-md">
          {content.zoomMessage}
        </p>

        {zoomState === 'space' && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={startJourney}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-xl shadow-emerald-950/60 transition-all transform hover:scale-105"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{content.startJourney}</span>
            </button>
            <button
              type="button"
              onClick={skipAnimation}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white/90 bg-black/40 hover:bg-black/60 border border-white/20 rounded-lg backdrop-blur-md transition-all"
            >
              <SkipForward className="w-4 h-4" />
              <span>{content.skipIntro}</span>
            </button>
          </div>
        )}

        {zoomState === 'zooming' && (
          <div className="max-w-md mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs text-emerald-300 font-mono">
              <span>DESCENDING FROM ORBIT...</span>
              <span>ZOOMING TO PALESTINE</span>
            </div>
            <div className="w-full bg-black/60 rounded-full h-2 overflow-hidden border border-emerald-500/40 backdrop-blur-md">
              <div className="bg-emerald-400 h-full w-full animate-pulse transition-all" />
            </div>
            <button
              type="button"
              onClick={skipAnimation}
              className="text-xs text-white/70 hover:text-white underline underline-offset-4 pt-1"
            >
              {content.skipIntro}
            </button>
          </div>
        )}

        {zoomState === 'arrived' && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/90 border border-emerald-400 text-emerald-200 text-sm font-semibold rounded-md shadow-lg">
              📍 {content.factoryBadge}
            </span>
            <button
              type="button"
              onClick={replayAnimation}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/80 bg-black/40 hover:bg-black/60 border border-white/20 rounded-md backdrop-blur-md transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{content.replayIntro}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
