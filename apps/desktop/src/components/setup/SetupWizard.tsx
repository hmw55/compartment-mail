import React, { useState } from 'react';
import { WelcomeScreen } from './WelcomeScreen';
import { SyncStep } from './SyncStep';

// Workflow Navigation State Enums
type SetupStep = 'WELCOME' | 'SYNC_CHOOSE';

interface SetupWizardProps {
    onComplete: () => void;
}

export const SetupWizard: React.FC<SetupWizardProps> = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState<SetupStep>('WELCOME');

    // Linear Pipeline Handlers
    const handleNextFromWelcome = () => setCurrentStep('SYNC_CHOOSE');
    const handleNextFromSync = () => onComplete();

    // View Composition Strategy Determinant
    switch (currentStep) {
        case 'WELCOME':
        return <WelcomeScreen onNext={handleNextFromWelcome} />;
        
        case 'SYNC_CHOOSE':
        return <SyncStep onNext={handleNextFromSync} />;
        default:
        return <WelcomeScreen onNext={handleNextFromWelcome} />;
    }
};