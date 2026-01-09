import React from 'react';
import { Link, Navigate } from 'react-router-dom';

const LandingPage = () => {
    const token = localStorage.getItem('token');
    if (token) return <Navigate to="/dashboard" />;

    const colors = {
        bgMain: '#dda3b2',
        bgCard: '#fff0f5',
        primary: '#e85d92',
        textDark: '#6d4555',
        textLight: '#9e7788',
        white: '#ffffff'
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: colors.bgMain, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontFamily: 'Arial, sans-serif',
            padding: '20px'
        }}>
            <div style={{ 
                width: '100%',
                maxWidth: '600px', 
                background: colors.bgCard, 
                borderRadius: '25px', 
                padding: '40px', 
                textAlign: 'center', 
                border: `2px solid ${colors.textDark}`,
                boxShadow: '0 15px 30px rgba(0,0,0,0.15)'
            }}>
                
                <div style={{ fontSize: '60px', marginBottom: '10px' }}>🥗</div>
                <h1 style={{ color: colors.textDark, fontSize: '36px', margin: '10px 0' }}>Weight Tracker</h1>
                <p style={{ color: colors.textLight, fontSize: '18px', lineHeight: '1.6', marginBottom: '40px' }}>
                    Yuk mulai hidup sehatmu hari ini! Pantau berat badan dan targetmu dengan mudah.
                </p>

            
                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                    <Link to="/login" style={{ 
                        padding: '12px 30px', background: colors.primary, color: 'white', 
                        borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold', fontSize: '16px',
                        boxShadow: '0 4px 0 rgba(0,0,0,0.1)'
                    }}>
                        MASUK
                    </Link>
                    <Link to="/register" style={{ 
                        padding: '12px 30px', background: 'white', color: colors.primary, 
                        borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold', fontSize: '16px',
                        border: `2px solid ${colors.primary}`
                    }}>
                        DAFTAR
                    </Link>
                </div>

                <div style={{ marginTop: '40px', fontSize: '12px', color: colors.textLight }}>
                    &copy; by Aisyah Amaliah Sumidra
                </div>
            </div>
        </div>
    );
};

export default LandingPage;