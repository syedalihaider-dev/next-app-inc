'use client';

import { useEffect, useRef } from 'react';

// Defers downloading a muted background video until it nears the viewport,
// and pauses it when off-screen. Respects reduced-motion preferences.
const LazyVideo = ({ src, className }) => {
    const ref = useRef(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return undefined;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let loaded = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (!loaded) {
                        video.src = src;
                        video.load();
                        loaded = true;
                    }
                    if (!reduceMotion) video.play().catch(() => {});
                } else if (loaded) {
                    video.pause();
                }
            },
            { rootMargin: '250px 0px' }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [src]);

    return (
        <video
            ref={ref}
            className={className}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
        />
    );
};

export default LazyVideo;
