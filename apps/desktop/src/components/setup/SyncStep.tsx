// apps/desktop/src/components/setup/SyncStep.tsx
import React, { useState } from 'react';
import { SyncInfoModal } from './SyncInfoModal';
import { Laptop, HardDriveDownload, HelpCircle, ArrowLeft } from 'lucide-react';

interface SyncStepProps {
    onNext: () => void;
}

export const SyncStep: React.FC<SyncStepProps> = ({ onNext }) => {
    const [showAdvancedInputs, setShowAdvancedInputs] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                {/* Module Header */}
                <h2 style={titleStyle}>How would you like to start?</h2>
                <p style={textStyle}>
                    Compartment Mail securely separates your brand environments directly on your hardware. Select an initialization pathway below.
                </p>

                {/* Simplified User Interaction Layer */}
                {!showAdvancedInputs ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
                    {/* Fresh Initialization Target */}
                    <button 
                        onClick={onNext}
                        style={actionCardStyle}
                        onMouseOver={(e) => {
                            e.currentTarget.style.borderColor = '#3b82f6';
                            const baseIcon = e.currentTarget.querySelector('.icon-wrapper');
                            if (baseIcon) (baseIcon as HTMLElement).style.color = '#3b82f6';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.borderColor = '#3f3f46';
                            const baseIcon = e.currentTarget.querySelector('.icon-wrapper');
                            if (baseIcon) (baseIcon as HTMLElement).style.color = '#a1a1aa';
                        }}
                    >
                        <div style={flexLayoutRowStyle}>
                            <div className="icon-wrapper" style={iconBadgeStyle}>
                                <Laptop size={20} />
                            </div>
                            <div>
                                <div style={actionCardTitleStyle}>✨ Create Fresh Local Workspace</div>
                                <div style={actionCardDescStyle}>Perfect for first-time setup. Keeps everything safely isolated right on this computer.</div>
                            </div>
                        </div>
                    </button>

                    {/* Sync Distribution Target */}
                    <button 
                        onClick={() => setShowAdvancedInputs(true)}
                        style={actionCardStyle}
                        onMouseOver={(e) => {
                            e.currentTarget.style.borderColor = '#10b981';
                            const baseIcon = e.currentTarget.querySelector('.icon-wrapper');
                            if (baseIcon) (baseIcon as HTMLElement).style.color = '#10b981';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.borderColor = '#3f3f46';
                            const baseIcon = e.currentTarget.querySelector('.icon-wrapper');
                            if (baseIcon) (baseIcon as HTMLElement).style.color = '#a1a1aa';
                        }}
                    >
                        <div style={flexLayoutRowStyle}>
                            <div className="icon-wrapper" style={iconBadgeStyle}>
                                <HardDriveDownload size={20} />
                            </div>
                            <div>
                                <div style={actionCardTitleStyle}>🔗 Link an Existing Device</div>
                                <div style={actionCardDescStyle}>Already set up on your phone or another laptop? Sync your existing compartments over.</div>
                            </div>
                        </div>
                    </button>
                </div>
                ) : (
                    /* Remote Key Synchronization Cluster Form */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                        <div>
                            <label style={labelStyle}>Private Sync Link</label>
                            <input type="text" placeholder="https://your-private-sync-server.com" style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Secret Access Token</label>
                            <input type="password" placeholder="Enter your private encryption token" style={inputStyle} />
                        </div>
                        
                        {/* View Switching Footers */}
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button onClick={() => setShowAdvancedInputs(false)} style={secondaryButtonStyle}>
                                <ArrowLeft size={14} style={{ marginRight: '4px' }} /> Back
                            </button>
                            <button onClick={onNext} style={primaryButtonStyle}>
                                Connect & Sync Workspace
                            </button>
                        </div>
                    </div>
                )}

                {/* Instructive Context Modal Launcher */}
                <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                    <button 
                        onClick={() => setIsModalOpen(true)} 
                        style={infoLinkStyle}
                        onMouseOver={(e) => e.currentTarget.style.color = '#60a5fa'}
                        onMouseOut={(e) => e.currentTarget.style.color = '#3b82f6'}
                    >
                        <HelpCircle size={14} style={{ marginRight: '6px', verticalAlign: 'middle', display: 'inline' }} />
                            What is sync and how do I set it up for free?
                    </button>
                </div>
            </div>

            {/* Overlaid Context Modals */}
            <SyncInfoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

// Presentation CSS Tokens
const containerStyle: React.CSSProperties = { 
    width: '100vw', 
    height: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#18181b', 
    color: '#f4f4f5', 
    fontFamily: 'system-ui, sans-serif', 
    padding: '1.5rem', 
    boxSizing: 'border-box', 
    userSelect: 'none' 
};

const cardStyle: React.CSSProperties = { 
    backgroundColor: '#27272a', 
    padding: '2.5rem', 
    borderRadius: '0.75rem', 
    maxWidth: '540px', 
    width: '100%', 
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)', 
    boxSizing: 'border-box' 
};

const titleStyle: React.CSSProperties = { 
    fontSize: '1.75rem', 
    textAlign: 'center',
    fontWeight: 700, 
    margin: '0 0 0.75rem 0', 
    letterSpacing: '-0.03em', 
    color: '#ffffff' 
};

const textStyle: React.CSSProperties = { 
    color: '#a1a1aa', 
    fontSize: '0.95rem', 
    lineHeight: '1.6', 
    margin: 0 
};

const actionCardStyle: React.CSSProperties = { 
    width: '100%', 
    backgroundColor: '#18181b', 
    border: '1px solid #3f3f46', 
    borderRadius: '0.5rem', 
    padding: '1.25rem', 
    textAlign: 'left', 
    cursor: 'pointer', 
    transition: 'border-color 0.2s', 
    color: 'inherit', 
    outline: 'none' 
};

const flexLayoutRowStyle: React.CSSProperties = { 
    display: 'flex', 
    gap: '1rem', 
    alignItems: 'flex-start' 
};

const iconBadgeStyle: React.CSSProperties = { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: '40px', 
    height: '40px', 
    backgroundColor: '#27272a', 
    borderRadius: '0.5rem', 
    color: '#a1a1aa', 
    transition: 'color 0.2s', 
    flexShrink: 0 
};

const actionCardTitleStyle: React.CSSProperties = { 
    fontSize: '1.05rem', 
    fontWeight: 600, 
    marginBottom: '0.25rem', 
    color: '#ffffff' 
};

const actionCardDescStyle: React.CSSProperties = { 
    fontSize: '0.85rem', 
    color: '#a1a1aa', 
    lineHeight: '1.4' 
};

const labelStyle: React.CSSProperties = { 
    display: 'block', 
    fontSize: '0.85rem', 
    fontWeight: 600, 
    color: '#d4d4d8', 
    marginBottom: '0.4rem' 
};

const inputStyle: React.CSSProperties = { 
    width: '100%', 
    backgroundColor: '#18181b', 
    border: '1px solid #3f3f46', 
    borderRadius: '0.375rem', 
    padding: '0.625rem 0.75rem', 
    color: '#ffffff', 
    fontSize: '0.95rem', 
    boxSizing: 'border-box', 
    outline: 'none' 
};

const primaryButtonStyle: React.CSSProperties = { 
    flex: 1, 
    backgroundColor: '#2563eb', 
    color: '#ffffff', 
    border: 'none', 
    padding: '0.625rem 1.25rem', 
    fontSize: '0.95rem', 
    fontWeight: 600, 
    borderRadius: '0.375rem', 
    cursor: 'pointer', 
    transition: 'background-color 0.2s' 
};

const secondaryButtonStyle: React.CSSProperties = { 
    display: 'inline-flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: 'transparent', 
    color: '#a1a1aa', 
    border: '1px solid #3f3f46', 
    padding: '0.625rem 1.25rem', 
    fontSize: '0.95rem', 
    fontWeight: 500, 
    borderRadius: '0.375rem', 
    cursor: 'pointer', 
    transition: 'color 0.2s' 
};

const infoLinkStyle: React.CSSProperties = { 
    background: 'none', 
    border: 'none', 
    color: '#3b82f6', 
    fontSize: '0.85rem', 
    fontWeight: 500, 
    cursor: 'pointer', 
    transition: 'color 0.2s', 
    outline: 'none' 
};