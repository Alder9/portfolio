import React, { useMemo, useState, useEffect } from 'react';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { getVisibleItems, GRID_SIZE, type GridItemData } from '../utils/gridUtils';
import { GridItem } from './GridItem';
import { ImageDialog } from './ImageDialog';

export const InfiniteGrid: React.FC = () => {
    const { position, handleMouseDown, scale } = useInfiniteScroll();
    const [viewportSize, setViewportSize] = useState({ width: window.innerWidth, height: window.innerHeight });
    const [selectedImage, setSelectedImage] = useState<GridItemData | null>(null);

    useEffect(() => {
        const handleResize = () => {
            setViewportSize({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const items = useMemo(() => {
        return getVisibleItems(viewportSize.width, viewportSize.height, position.x, position.y, scale);
    }, [position.x, position.y, viewportSize, scale]);

    const handleImageClick = (data: GridItemData) => {
        setSelectedImage(data);
    };

    const handleCloseDialog = () => {
        setSelectedImage(null);
    };

    return (
        <div
            style={{
                width: '100vw',
                height: '100vh',
                overflow: 'hidden',
                position: 'relative',
                backgroundColor: '#0a0a0a',
                cursor: 'grab',
                userSelect: 'none',
            }}
            onMouseDown={handleMouseDown}
        >
            {/* Fixed Grid Background - always 5px regardless of zoom */}
            <div
                style={{
                    position: 'absolute',
                    inset: -GRID_SIZE * 100,
                    backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
                    backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                    transform: `translate(${position.x % GRID_SIZE}px, ${position.y % GRID_SIZE}px)`,
                    pointerEvents: 'none',
                }}
            />

            {/* Items Container - scales with zoom */}
            <div
                style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: `scale(${scale}) translate(${position.x}px, ${position.y}px)`,
                    transformOrigin: '0 0',
                    willChange: 'transform',
                }}
            >
                {items.map((item) => (
                    <GridItem key={item.id} data={item} onClick={handleImageClick} />
                ))}
            </div>

            {/* Overlay UI */}
            <div style={{
                position: 'fixed',
                bottom: 30,
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(10px)',
                padding: '10px 20px',
                borderRadius: '30px',
                color: 'white',
                pointerEvents: 'none',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '0.9rem'
            }}>
                Drag to explore • Scroll to zoom • {items.length}/18 images visible
            </div>

            <ImageDialog
                isOpen={!!selectedImage}
                onClose={handleCloseDialog}
                data={selectedImage}
            />
        </div>
    );
};
