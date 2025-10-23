'use client';

import { useRef, useState, useEffect } from 'react';
import type { Video } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Maximize, Minimize } from 'lucide-react';

export default function VideoPlayer({ video }: { video: Video }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-black relative group">
      <video
        ref={videoRef}
        src={video.videoUrl}
        controls
        autoPlay
        className="w-full h-full object-contain z-10"
      >
        Your browser does not support the video tag.
      </video>
      <div className="absolute bottom-5 right-5 z-20 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity">
        <Button 
          onClick={toggleFullscreen} 
          variant="outline" 
          size="icon" 
          className="bg-black/50 text-white hover:bg-primary hover:text-primary-foreground border-white/50 hover:border-primary"
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
