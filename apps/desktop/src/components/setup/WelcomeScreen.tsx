import React from 'react';
import { Layers, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
    onNext: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
    return (
        <div style={containerStyle}>
            <div style={contentWrapperStyle}>
                
                {/* App Branding Identity Core */}
                <div style={iconContainerStyle}>
                    {/* TODO: UPDATE WITH LOGO */}
                </div>

                {/* Dynamic Context Headers */}
                <h1 style={titleStyle}>Welcome</h1>
                <p style={textStyle}>
                    A premium, context-isolated local client built to separate independent brand networks, side assets, and email ecosystems.
                </p>

                {/* Feature Isolation Matrix Grid */}
                <div style={gridStyle}>
                    <div style={gridItemStyle}>
                        <ShieldCheck style={iconStyle} size={16} />
                        <div style={metaFlexStyle}>
                            <h4 style={gridTitleStyle}>Zero-Cloud Cache</h4>
                            <p style={gridDescStyle}>Your credentials stay localized on your hard drive.</p>
                        </div>
                    </div>
                    
                    <div style={gridItemStyle}>
                        <Mail style={iconStyle} size={16} />
                        <div style={metaFlexStyle}>
                            <h4 style={gridTitleStyle}>Context Boundaries</h4>
                            <p style={gridDescStyle}>Eliminate messy account cross-pollination.</p>
                        </div>
                    </div>
                </div>

                {/* Workflow Progression Handler */}
                <button 
                    onClick={onNext}
                    style={primaryButtonStyle}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#4338CA'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4F46E5'}
                >
                    Get Started
                    <ArrowRight size={14} />
                </button>
            </div>
        </div>
    );
};

// Presentation CSS Tokens
const containerStyle: React.CSSProperties = { 
    width: '100vw', 
    height: '100vh', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#0C0C0E', 
    color: '#E4E4E7', 
    padding: '1.5rem', 
    boxSizing: 'border-box', 
    fontFamily: 'system-ui, sans-serif', 
    userSelect: 'none' 
};

const contentWrapperStyle: React.CSSProperties = { 
    textAlign: 'center', 
    maxWidth: '440px', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center' 
};

const iconContainerStyle: React.CSSProperties = { 
    width: '64px', 
    height: '64px', 
    borderRadius: '1rem', 
    backgroundColor: '#16161A', 
    border: '1px solid #27272A', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    color: '#818CF8', 
    boxShadow: '0 8px 30px rgba(0,0,0,0.5)', 
    marginBottom: '2rem' 
};

const titleStyle: React.CSSProperties = { 
    fontSize: '2.625rem', 
    fontWeight: 700, 
    letterSpacing: '-0.025em', 
    color: '#FFFFFF', 
    lineHeight: '1.15', 
    margin: '0 0 0.75rem 0' 
};

const textStyle: React.CSSProperties = { 
    color: '#A1A1AA', 
    fontSize: '0.875rem', 
    lineHeight: '1.6', 
    fontWeight: 400, 
    margin: '0 0 2rem 0', 
    textAlign: 'center', 
    maxWidth: '380px' 
};

const gridStyle: React.CSSProperties = { 
    width: '100%', 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr', 
    columnGap: '1.5rem', 
    borderTop: '1px solid #1F1F23', 
    borderBottom: '1px solid #1F1F23', 
    paddingTop: '1.5rem', 
    paddingBottom: '1.5rem', 
    marginBottom: '2rem', 
    textAlign: 'left' 
};

const gridItemStyle: React.CSSProperties = { 
    display: 'flex', 
    flexDirection: 'column',
    gap: '0.75rem', 
    alignItems: 'center',
    textAlign: 'center'
};

const iconStyle: React.CSSProperties = { 
    color: '#818CF8', 
    flexShrink: 0, 
    marginTop: '2px' 
};

const metaFlexStyle: React.CSSProperties = { 
    display: 'flex', 
    flexDirection: 'column' 
};

const gridTitleStyle: React.CSSProperties = { 
    fontSize: '0.8125rem', 
    fontWeight: 600, 
    color: '#F4F4F5', 
    margin: 0, 
    lineHeight: 1 
};

const gridDescStyle: React.CSSProperties = { 
    fontSize: '0.6875rem', 
    color: '#71717A', 
    lineHeight: '1.4', 
    margin: '6px 0 0 0' 
};

const primaryButtonStyle: React.CSSProperties = { 
    height: '42px', 
    display: 'inline-flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '0.5rem', 
    backgroundColor: '#4F46E5', 
    color: '#FFFFFF', 
    fontWeight: 500, 
    fontSize: '0.8125rem', 
    paddingLeft: '1.25rem', 
    paddingRight: '1.25rem', 
    borderRadius: '0.75rem', 
    border: 'none', 
    transition: 'all 0.2s', 
    boxShadow: '0 4px 12px rgba(79,70,229,0.15)', 
    cursor: 'pointer' 
};