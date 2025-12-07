import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
    const navigate = useNavigate();

    return (
        <header style={{
            backgroundColor: 'black',
            padding: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 100,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '80px',
            boxSizing: 'border-box'
        }}>
            <div
                onClick={() => navigate('/')}
                style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'black',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    cursor: 'pointer'
                }}
            >
                L
            </div>
        </header>
    );
};
