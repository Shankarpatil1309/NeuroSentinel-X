import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import NetworkTopologyViewer from './components/NetworkTopologyViewer';
import ThreatEventStream from './components/ThreatEventStream';
import ThreatCorrelationMatrix from './components/ThreatCorrelationMatrix';
import FirewallAnalytics from './components/FirewallAnalytics';
import AdvancedFilters from './components/AdvancedFilters';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const NetworkThreatIntelligenceDashboard = () => {
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [threatFilter, setThreatFilter] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');
  const [geoLocationEnabled, setGeoLocationEnabled] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [systemStatus, setSystemStatus] = useState('operational');

  // Network segment options
  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'dmz', label: 'DMZ Network' },
    { value: 'internal', label: 'Internal Network' },
    { value: 'guest', label: 'Guest Network' },
    { value: 'iot', label: 'IoT Devices' },
    { value: 'servers', label: 'Server Farm' }
  ];

  // Threat severity filter options
  const threatFilterOptions = [
    { value: 'all', label: 'All Threats' },
    { value: 'critical', label: 'Critical Only' },
    { value: 'high', label: 'High & Above' },
    { value: 'medium', label: 'Medium & Above' },
    { value: 'active', label: 'Active Threats' }
  ];

  // Time range options
  const timeRangeOptions = [
    { value: '1h', label: 'Last Hour' },
    { value: '6h', label: 'Last 6 Hours' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' }
  ];

  const handleFiltersChange = (filters) => {
    setThreatFilter(filters?.severity);
    setTimeRange(filters?.timeRange);
    // Apply other filter changes as needed
  };

  const handleExportData = (filters) => {
    const exportData = {
      timestamp: new Date()?.toISOString(),
      filters: filters,
      segment: selectedSegment,
      timeRange: timeRange,
      systemStatus: systemStatus
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `network-threat-intelligence-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  const refreshDashboard = () => {
    setLastUpdated(new Date());
    // Trigger refresh for all components
  };

  useEffect(() => {
    // Auto-refresh timer
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  useEffect(() => {
    // Simulate system status monitoring
    const statusCheck = setInterval(() => {
      const statuses = ['operational', 'warning', 'degraded'];
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setSystemStatus(randomStatus);
    }, 60000); // Check every minute

    return () => clearInterval(statusCheck);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="network-admin"
        alertLevel={threatFilter === 'critical' ? 'critical' : 'normal'}
        systemHealth={systemStatus}
        onNavigate={() => {}}
        onAlertAcknowledge={() => {}}
        onEmergencyMode={() => {}}
      />
      <main className="pt-16">
        <div className="container mx-auto px-6 py-8">
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Network Threat Intelligence
              </h1>
              <p className="text-text-secondary">
                Real-time network security monitoring and threat analysis
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Clock" size={16} />
                <span>Last updated: {lastUpdated?.toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  systemStatus === 'operational' ? 'bg-success' : 
                  systemStatus === 'warning' ? 'bg-warning' : 'bg-error'
                }`} />
                <span className="text-sm text-text-secondary capitalize">
                  {systemStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-8">
            <Select
              label="Network Segment"
              options={segmentOptions}
              value={selectedSegment}
              onChange={setSelectedSegment}
            />
            
            <Select
              label="Threat Filter"
              options={threatFilterOptions}
              value={threatFilter}
              onChange={setThreatFilter}
            />
            
            <Select
              label="Time Range"
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
            />
            
            <div className="flex items-end">
              <Button
                variant={geoLocationEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => setGeoLocationEnabled(!geoLocationEnabled)}
                iconName="MapPin"
                iconSize={16}
                fullWidth
              >
                Geo Mapping
              </Button>
            </div>
            
            <div className="flex items-end">
              <Button
                variant="outline"
                size="sm"
                onClick={refreshDashboard}
                iconName="RefreshCw"
                iconSize={16}
                fullWidth
              >
                Refresh
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="mb-8">
            <AdvancedFilters 
              onFiltersChange={handleFiltersChange}
              onExport={handleExportData}
            />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
            {/* Network Topology Viewer - Left Panel (8 cols) */}
            <div className="xl:col-span-8">
              <NetworkTopologyViewer 
                selectedSegment={selectedSegment}
                threatFilter={threatFilter}
                timeRange={timeRange}
              />
            </div>
            
            {/* Threat Event Stream - Right Panel (4 cols) */}
            <div className="xl:col-span-4">
              <ThreatEventStream 
                threatFilter={threatFilter}
                timeRange={timeRange}
              />
            </div>
          </div>

          {/* Threat Correlation Matrix - Full Width */}
          <div className="mb-8">
            <ThreatCorrelationMatrix 
              timeRange={timeRange}
              selectedSegment={selectedSegment}
            />
          </div>

          {/* Firewall Analytics - Full Width */}
          <div className="mb-8">
            <FirewallAnalytics 
              timeRange={timeRange}
            />
          </div>

          {/* Footer Status Bar */}
          <div className="bg-card rounded-lg border border-subtle p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-success)" />
                  <span className="text-text-secondary">Firewall: Active</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Activity" size={16} color="var(--color-primary)" />
                  <span className="text-text-secondary">IDS: Monitoring</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Database" size={16} color="var(--color-warning)" />
                  <span className="text-text-secondary">Logs: 98% Capacity</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <span>Auto-refresh: {refreshInterval}s</span>
                <span>•</span>
                <span>© {new Date()?.getFullYear()} NeuroSentinel Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NetworkThreatIntelligenceDashboard;