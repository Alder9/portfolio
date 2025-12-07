import React from 'react';
import { type GridItemData } from '../utils/gridUtils';

interface GridItemProps {
    data: GridItemData;
    onClick: (data: GridItemData) => void;
}

export const GridItem: React.FC<GridItemProps> = ({ data, onClick }) => {
    return (
        <div
            style={{
                position: 'absolute',
                left: data.x,
                top: data.y,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                cursor: 'pointer',
            }}
            className="grid-item"
            onClick={() => onClick(data)}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.5)';
                e.currentTarget.style.zIndex = '10';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
                e.currentTarget.style.zIndex = '1';
            }}
        >
            <img
                src={data.imageUrl}
                alt={data.caption}
                style={{
                    display: 'block',
                    maxWidth: `${data.width}px`,
                    maxHeight: `${data.height}px`,
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                }}
            />
        </div>
    );
};
