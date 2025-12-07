import React, { useEffect } from 'react';
import { type GridItemData } from '../utils/gridUtils';

interface ImageDialogProps {
    isOpen: boolean;
    onClose: () => void;
    data: GridItemData | null;
}

export const ImageDialog: React.FC<ImageDialogProps> = ({ isOpen, onClose, data }) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !data) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                backdropFilter: 'blur(10px)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: isOpen ? 1 : 0,
                transition: 'opacity 0.3s ease',
                padding: '40px',
            }}
            onClick={onClose}
        >
            <div
                style={{
                    position: 'relative',
                    maxWidth: '90vw',
                    maxHeight: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={data.imageUrl}
                    alt={data.caption}
                    style={{
                        maxWidth: '100%',
                        maxHeight: '80vh',
                        objectFit: 'contain',
                        borderRadius: '4px',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    }}
                />
                <div
                    style={{
                        marginTop: '20px',
                        color: 'white',
                        textAlign: 'center',
                        animation: 'fadeIn 0.5s ease 0.2s forwards',
                        opacity: 0,
                    }}
                >
                    <h2 style={{ margin: '0 0 8px 0', fontSize: '1.5rem', fontWeight: 500 }}>{data.caption}</h2>
                    {data.title && (
                        <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.7)' }}>{data.title}</p>
                    )}
                </div>

                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '-40px',
                        right: '-40px',
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        fontSize: '2rem',
                        cursor: 'pointer',
                        padding: '10px',
                        opacity: 0.7,
                        transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                >
                    ×
                </button>
            </div>
            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
        </div>
    );
};
