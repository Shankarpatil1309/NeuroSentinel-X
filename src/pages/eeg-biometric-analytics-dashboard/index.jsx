import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import EEGWaveformChart from './components/EEGWaveformChart';
import FrequencyBandAnalysis from './components/FrequencyBandAnalysis';
import AuthenticationScoring from './components/AuthenticationScoring';
import StressMonitoring from './components/StressMonitoring';
import DeviceConnectionStatus from './components/DeviceConnectionStatus';
import SecurityCorrelationMatrix from './components/SecurityCorrelationMatrix';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const EEGBiometricAnalyticsDashboard = () => {
  const [selectedUser, setSelectedUser] = useState('user_001');
  const [selectedChannels, setSelectedChannels] = useState(['FP1', 'FP2', 'F3', 'F4']);
  const [selectedBands, setSelectedBands] = useState(['alpha', 'beta', 'theta', 'delta']);
  const [isRecording, setIsRecording] = useState(true);
  const [alertLevel, setAlertLevel] = useState('normal');
  const [dashboardStats, setDashboardStats] = useState({
    activeUsers: 0,
    connectedDevices: 0,
    authenticationRate: 0,
    averageStress: 0
  });

  // Mock users for selection
  const users = [
    { id: 'user_001', name: 'Divya', role: 'Security Analyst', status: 'active' },
    { id: 'user_002', name: 'Bhakti', role: 'SOC Manager', status: 'active' },
    { id: 'user_003', name: 'Bindu', role: 'Threat Hunter', status: 'idle' },
    { id: 'user_004', name: 'Deepika', role: 'Incident Responder', status: 'offline' }
  ];

  // Update dashboard statistics
  useEffect(() => {
    const interval = setInterval(() => {
      setDashboardStats({
        activeUsers: users?.filter(u => u?.status === 'active')?.length,
        connectedDevices: Math.floor(3 + Math.random() * 2),
        authenticationRate: 85 + Math.random() * 10,
        averageStress: 35 + Math.random() * 20
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleChannelToggle = (channelId) => {
    setSelectedChannels(prev => 
      prev?.includes(channelId)
        ? prev?.filter(id => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handleBandToggle = (bandId) => {
    setSelectedBands(prev => 
      prev?.includes(bandId)
        ? prev?.filter(id => id !== bandId)
        : [...prev, bandId]
    );
  };

  const handleRecordingToggle = () => {
    setIsRecording(!isRecording);
  };

  const handleAuthenticationEvent = (event) => {
    console.log('Authentication event:', event);
    if (event?.status === 'rejected') {
      setAlertLevel('warning');
    }
  };

  const handleStressAlert = (alert) => {
    console.log('Stress alert:', alert);
    if (alert?.level > 80) {
      setAlertLevel('critical');
    }
  };

  const handleCorrelationAlert = (alert) => {
    console.log('Correlation alert:', alert);
    if (alert?.severity === 'high') {
      setAlertLevel('critical');
    }
  };

  const getUserStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'idle': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const selectedUserData = users?.find(u => u?.id === selectedUser);

  return (
    <>
      <Helmet>
        <title>EEG Biometric Analytics Dashboard - NeuroSentinel Analytics</title>
        <meta name="description" content="Monitor EEG-based authentication patterns, stress-induced security risks, and biometric analytics for comprehensive security monitoring." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          userRole="analyst"
          alertLevel={alertLevel}
          systemHealth="healthy"
          onNavigate={(path) => console.log('Navigate to:', path)}
          onAlertAcknowledge={(alertId) => console.log('Alert acknowledged:', alertId)}
          onEmergencyMode={(enabled) => console.log('Emergency mode:', enabled)}
        />

        <main className="pt-16">
          <div className="max-w-[1920px] mx-auto p-6">
            {/* Dashboard Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-text-primary mb-2">
                    EEG Biometric Analytics
                  </h1>
                  <p className="text-text-secondary">
                    Monitor authentication patterns and stress-induced security risks through comprehensive brainwave analysis
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  {/* User Selector */}
                  <div className="flex items-center space-x-2 bg-card rounded-lg border border-subtle p-3">
                    <Icon name="User" size={16} color="var(--color-primary)" />
                    <select
                      value={selectedUser}
                      onChange={(e) => setSelectedUser(e?.target?.value)}
                      className="bg-transparent text-text-primary text-sm font-medium border-none outline-none"
                    >
                      {users?.map(user => (
                        <option key={user?.id} value={user?.id} className="bg-surface text-text-primary">
                          {user?.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Recording Control */}
                  <Button
                    variant={isRecording ? "destructive" : "default"}
                    onClick={handleRecordingToggle}
                    iconName={isRecording ? "Square" : "Circle"}
                    iconPosition="left"
                    iconSize={16}
                  >
                    {isRecording ? 'Stop Recording' : 'Start Recording'}
                  </Button>
                </div>
              </div>

              {/* Selected User Info */}
              {selectedUserData && (
                <div className="bg-card rounded-lg border border-subtle p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <Icon name="User" size={24} color="var(--color-primary)" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">{selectedUserData?.name}</h3>
                        <div className="flex items-center space-x-3 text-sm">
                          <span className="text-text-secondary">{selectedUserData?.role}</span>
                          <span className="text-text-secondary">•</span>
                          <span className={getUserStatusColor(selectedUserData?.status)}>
                            {selectedUserData?.status?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold text-text-primary">
                          {dashboardStats?.activeUsers}
                        </div>
                        <div className="text-xs text-text-secondary">Active Users</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-text-primary">
                          {dashboardStats?.connectedDevices}
                        </div>
                        <div className="text-xs text-text-secondary">Connected Devices</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-text-primary">
                          {dashboardStats?.authenticationRate?.toFixed(1)}%
                        </div>
                        <div className="text-xs text-text-secondary">Auth Success Rate</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-text-primary">
                          {dashboardStats?.averageStress?.toFixed(0)}%
                        </div>
                        <div className="text-xs text-text-secondary">Avg Stress Level</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
              {/* Primary EEG Waveform Display - 12 columns */}
              <div className="xl:col-span-3">
                <EEGWaveformChart
                  selectedChannels={selectedChannels}
                  isRecording={isRecording}
                  onChannelToggle={handleChannelToggle}
                  onZoomChange={(zoom) => console.log('Zoom changed:', zoom)}
                  onBaselineCalibrate={() => console.log('Baseline calibrated')}
                />
              </div>

              {/* Right Panel - Authentication & Device Status - 4 columns */}
              <div className="xl:col-span-1 space-y-6">
                <AuthenticationScoring
                  userId={selectedUser}
                  onThresholdChange={(threshold) => console.log('Threshold changed:', threshold)}
                  onAuthenticationEvent={handleAuthenticationEvent}
                />
                
                <DeviceConnectionStatus
                  onDeviceConnect={(deviceId) => console.log('Device connected:', deviceId)}
                  onDeviceDisconnect={(deviceId) => console.log('Device disconnected:', deviceId)}
                  onDeviceReconnect={(deviceId) => console.log('Device reconnected:', deviceId)}
                />
              </div>
            </div>

            {/* Secondary Analysis Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
              {/* Frequency Band Analysis */}
              <FrequencyBandAnalysis
                selectedBands={selectedBands}
                onBandToggle={handleBandToggle}
                isRealTime={isRecording}
              />

              {/* Stress Monitoring */}
              <StressMonitoring
                onStressAlert={handleStressAlert}
                onThresholdUpdate={(threshold) => console.log('Stress threshold updated:', threshold)}
                alertThreshold={70}
              />
            </div>

            {/* Security Correlation Matrix - Full Width */}
            <div className="mb-8">
              <SecurityCorrelationMatrix
                onCorrelationAlert={handleCorrelationAlert}
                onPatternDetected={(patterns) => console.log('Patterns detected:', patterns)}
              />
            </div>

            {/* Mobile Responsive Tabs for smaller screens */}
            <div className="xl:hidden">
              <div className="bg-card rounded-lg border border-subtle p-4">
                <div className="text-center text-text-secondary">
                  <Icon name="Smartphone" size={48} className="mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">Mobile View</h3>
                  <p className="text-sm">
                    For the best experience with EEG analytics, please use a desktop or tablet device.
                    The complex visualizations and real-time monitoring require larger screen space.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default EEGBiometricAnalyticsDashboard;