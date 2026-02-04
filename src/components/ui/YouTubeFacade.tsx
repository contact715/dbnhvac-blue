'use client';

import { useState, useCallback } from 'react';
import { Play } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════
// YOUTUBE FACADE COMPONENT
// Lazy loads YouTube iframe only when user clicks play
// Improves LCP by ~1MB+ on initial load
// ═══════════════════════════════════════════════════════════════════

interface YouTubeFacadeProps {
    videoId: string;
    title: string;
    className?: string;
    thumbnailQuality?: 'default' | 'mq' | 'hq' | 'sd' | 'maxres';
    autoplay?: boolean;
    muted?: boolean;
    loop?: boolean;
    showPlayButton?: boolean;
}

/**
 * Extract YouTube video ID from various URL formats
 */
function extractVideoId(url: string): string | null {
    // Handle embed URLs: https://www.youtube.com/embed/VIDEO_ID
    const embedMatch = url.match(/youtube\.com\/embed\/([^?&]+)/);
    if (embedMatch) return embedMatch[1];

    // Handle watch URLs: https://www.youtube.com/watch?v=VIDEO_ID
    const watchMatch = url.match(/youtube\.com\/watch\?v=([^&]+)/);
    if (watchMatch) return watchMatch[1];

    // Handle short URLs: https://youtu.be/VIDEO_ID
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) return shortMatch[1];

    // Already a video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;

    return null;
}

/**
 * Get YouTube thumbnail URL
 */
function getThumbnailUrl(videoId: string, quality: YouTubeFacadeProps['thumbnailQuality'] = 'maxres'): string {
    const qualityMap = {
        default: 'default',
        mq: 'mqdefault',
        hq: 'hqdefault',
        sd: 'sddefault',
        maxres: 'maxresdefault',
    };
    return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
}

export function YouTubeFacade({
    videoId: videoIdOrUrl,
    title,
    className = '',
    thumbnailQuality = 'maxres',
    autoplay = true,
    muted = true,
    loop = true,
    showPlayButton = true,
}: YouTubeFacadeProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [thumbnailError, setThumbnailError] = useState(false);

    const videoId = extractVideoId(videoIdOrUrl) || videoIdOrUrl;
    const thumbnailUrl = getThumbnailUrl(videoId, thumbnailError ? 'hq' : thumbnailQuality);

    const handleClick = useCallback(() => {
        setIsLoaded(true);
    }, []);

    const handleThumbnailError = useCallback(() => {
        // Fallback to lower quality thumbnail
        if (!thumbnailError) {
            setThumbnailError(true);
        }
    }, [thumbnailError]);

    // Build iframe URL with parameters
    const iframeSrc = `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&mute=${muted ? 1 : 0}&loop=${loop ? 1 : 0}&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`;

    if (isLoaded) {
        return (
            <iframe
                src={iframeSrc}
                title={title}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className={className}
                style={{ border: 'none' }}
                loading="lazy"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            className={`relative group cursor-pointer ${className}`}
            aria-label={`Play video: ${title}`}
        >
            {/* Thumbnail Image */}
            <img
                src={thumbnailUrl}
                alt={`Video thumbnail: ${title}`}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={handleThumbnailError}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Play Button */}
            {showPlayButton && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                        <Play
                            size={32}
                            className="text-white ml-1 group-hover:scale-110 transition-transform"
                            fill="white"
                        />
                    </div>
                </div>
            )}

            {/* Video Title - for accessibility */}
            <span className="sr-only">{title}</span>
        </button>
    );
}

/**
 * Auto-playing background video facade
 * Loads immediately but with lower impact
 */
export function YouTubeBackgroundFacade({
    videoId: videoIdOrUrl,
    title = 'Background Video',
    className = '',
    fallbackImage,
    startTime = 0,
}: {
    videoId: string;
    title?: string;
    className?: string;
    fallbackImage?: string;
    startTime?: number;
}) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    const videoId = extractVideoId(videoIdOrUrl) || videoIdOrUrl;
    const thumbnailUrl = fallbackImage || getThumbnailUrl(videoId, 'maxres');

    // Load video on any user interaction with the page
    const handleInteraction = useCallback(() => {
        if (!hasInteracted) {
            setHasInteracted(true);
            // Small delay to ensure smooth interaction
            setTimeout(() => setIsLoaded(true), 100);
        }
    }, [hasInteracted]);

    // Attach interaction listeners
    if (typeof window !== 'undefined' && !hasInteracted) {
        window.addEventListener('scroll', handleInteraction, { once: true, passive: true });
        window.addEventListener('mousemove', handleInteraction, { once: true, passive: true });
        window.addEventListener('touchstart', handleInteraction, { once: true, passive: true });
    }

    const iframeSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=${startTime}`;

    return (
        <div className={`relative ${className}`}>
            {/* Thumbnail/Fallback Image - always visible first */}
            <img
                src={thumbnailUrl}
                alt={title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    isLoaded ? 'opacity-0' : 'opacity-100'
                }`}
                loading="eager"
            />

            {/* YouTube iframe - loaded after interaction */}
            {isLoaded && (
                <iframe
                    src={iframeSrc}
                    title={title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full object-cover scale-[1.5] pointer-events-none"
                    style={{ border: 'none' }}
                />
            )}
        </div>
    );
}

export default YouTubeFacade;
