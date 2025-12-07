import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GRID_SIZE } from '../utils/gridUtils';

export const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            backgroundColor: '#0a0a0a',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Grid Background */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
                    backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                    pointerEvents: 'none',
                    zIndex: 0
                }}
            />

            {/* Content */}
            <main style={{
                flex: 1,
                padding: '120px 40px 40px', // Added top padding for fixed header
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '20px',
                zIndex: 1,
                overflowY: 'auto',
                alignContent: 'center',
                justifyContent: 'center',
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%'
            }}>
                {Array.from({ length: 8 }).map((_, i) => (
                    <div
                        key={i}
                        onClick={() => navigate('/gallery')}
                        style={{
                            aspectRatio: '1',
                            backgroundColor: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                        }}
                    >
                        <div style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            gap: '10px'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>+</span>
                            </div>
                            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>View Gallery {i + 1}</span>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
};
