import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AddApp.css';

const AddApp = () => {
    const navigate = useNavigate();

    // Representing apps currently on the user's device
    const deviceApps = [
        { id: 101, name: 'Uber', risk: 'Medium', data: ['Location', 'Payment Logs'], purpose: 'Ride-hailing and matching', duration: '30 days' },
        { id: 102, name: 'LinkedIn', risk: 'Low', data: ['Profile', 'Connections'], purpose: 'Professional networking', duration: 'Indefinite' },
        { id: 103, name: 'Instagram', risk: 'High', data: ['Location', 'Camera', 'Usage'], purpose: 'Social media and Ads', duration: '90 days' },
        { id: 104, name: 'Google Maps', risk: 'Medium', data: ['Location', 'Search History'], purpose: 'Navigation', duration: '30 days' },
        { id: 105, name: 'Snapchat', risk: 'High', data: ['Camera', 'Contacts', 'Microphone'], purpose: 'Social Messaging', duration: '1 year' }
    ];

    const handleConnect = (app) => {
        // Start the "Secured Phase" flow in Value Explorer
        navigate('/value-explorer', { state: { app: {
            appName: app.name,
            dataTypes: app.data,
            purpose: app.purpose,
            duration: app.duration,
            riskLevel: app.risk
        } } });
    };

    return (
        <div className="add-app-page container">
            <header className="page-header">
                <h2 className="neon-title">Apps on Your Device</h2>
                <p>Select an app to move it to the **Secured Phase** and manage its data impact.</p>
            </header>

            <div className="device-apps-grid">
                {deviceApps.map(app => (
                    <div key={app.id} className="device-app-card glass-card">
                        <div className="app-main">
                            <h3>{app.name}</h3>
                            <span className={`risk-indicator ${app.risk.toLowerCase()}`}>{app.risk} Risk</span>
                        </div>
                        <p className="app-data-preview">Data: {app.data.join(', ')}</p>
                        <button onClick={() => handleConnect(app)} className="neon-btn">
                            Move to Secure
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AddApp;
