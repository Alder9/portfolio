import { useState, useCallback, useEffect } from 'react';

interface Position {
    x: number;
    y: number;
}

export function useInfiniteScroll() {
    const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [lastMousePosition, setLastMousePosition] = useState<Position | null>(null);
    const [scale, setScale] = useState(1);

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        setIsDragging(true);
        setLastMousePosition({ x: e.clientX, y: e.clientY });
        document.body.style.cursor = 'grabbing';
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging || !lastMousePosition) return;

        const deltaX = (e.clientX - lastMousePosition.x) / scale;
        const deltaY = (e.clientY - lastMousePosition.y) / scale;

        setPosition((prev) => ({
            x: prev.x + deltaX,
            y: prev.y + deltaY,
        }));

        setLastMousePosition({ x: e.clientX, y: e.clientY });
    }, [isDragging, lastMousePosition, scale]);

    const handleWheel = useCallback((e: WheelEvent) => {
        e.preventDefault();
        const delta = -e.deltaY * 0.001;
        setScale((prev) => Math.min(Math.max(0.1, prev + delta), 3));
    }, []);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
        setLastMousePosition(null);
        document.body.style.cursor = 'default';
    }, []);

    useEffect(() => {
        window.addEventListener('wheel', handleWheel, { passive: false });
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, handleMouseMove, handleMouseUp, handleWheel]);

    return {
        position,
        scale,
        handleMouseDown,
        isDragging
    };
}
