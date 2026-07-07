// apps/desktop/src/App.tsx
import React, { useState } from 'react';
import { SetupWizard } from './components/setup/SetupWizard';

export default function App() {
    // Check localStorage to see if they've completely finished the wizard before
    const [hasCompletedSetup, setHasCompletedSetup] = useState(() => {
        return localStorage.getItem('compartment_setup_complete') === 'true';
    });

    const handleSetupCompletion = () => {
        localStorage.setItem('compartment_setup_complete', 'true');
        setHasCompletedSetup(true);
    };

    const handleGlobalReset = () => {
        localStorage.clear();
        setHasCompletedSetup(false);
        window.location.reload();
    };

    if (!hasCompletedSetup) {
        return <SetupWizard onComplete={handleSetupCompletion} />;
    }

    // Final Dashboard UI Stage
    return (
        <div style={{
            width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', backgroundColor: '#18181b',
            color: '#f4f4f5', fontFamily: 'system-ui, sans-serif'
        }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Dashboard Active Workspace</h1>
            <p style={{ color: '#a1a1aa', marginTop: '0.5rem' }}>Your isolated compartment grid environment will mount here.</p>
            <button 
                onClick={handleGlobalReset}
                style={{ marginTop: '2rem', padding: '0.5rem 1rem', backgroundColor: '#991b1b', color: '#fff', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}
            >
                Clear All Local Storage (Full Factory Reset)
            </button>
        </div>
    );
}