import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import SecurityEventTimeline from './components/SecurityEventTimeline';
import ActiveAlertsFeed from './components/ActiveAlertsFeed';
import NetworkTopologyHeatMap from './components/NetworkTopologyHeatMap';
import GlobalControls from './components/GlobalControls';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';



const SecurityOperationsCenterSOCCommandDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    metrics: [],
    events: [],
    alerts: [],
    networkNodes: []
  });
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('15min');
  const [severityFilters, setSeverityFilters] = useState({
    critical: true,
    high: true,
    medium: true,
    low: true
  });
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Mock data initialization
  useEffect(() => {
    const mockMetrics = [
      {
        id: 'active-threats',
        title: 'Active Threats',
        value: '23',
        trend: 'up',
        trendValue: '+5 (2h)',
        status: 'critical',
        icon: 'AlertTriangle',
        sparklineData: [15, 18, 12, 25, 20, 23, 28, 23]
      },
      {
        id: 'auth-success',
        title: 'Auth Success Rate',
        value: '94.2',
        unit: '%',
        trend: 'down',
        trendValue: '-1.2% (1h)',
        status: 'warning',
        icon: 'Key',
        sparklineData: [96, 95, 94, 95, 93, 94, 95, 94]
      },
      {
        id: 'intrusion-attempts',
        title: 'Intrusion Attempts',
        value: '147',
        trend: 'up',
        trendValue: '+12 (30m)',
        status: 'critical',
        icon: 'Shield',
        sparklineData: [120, 135, 140, 155, 142, 138, 150, 147]
      },
      {
        id: 'eeg-stress-alerts',
        title: 'EEG Stress Alerts',
        value: '8',
        trend: 'up',
        trendValue: '+3 (1h)',
        status: 'warning',
        icon: 'Brain',
        sparklineData: [3, 5, 4, 6, 7, 5, 8, 8]
      },
      {
        id: 'firewall-blocks',
        title: 'Firewall Blocks',
        value: '1,247',
        trend: 'up',
        trendValue: '+89 (15m)',
        status: 'normal',
        icon: 'Zap',
        sparklineData: [1100, 1150, 1200, 1180, 1220, 1240, 1260, 1247]
      },
      {
        id: 'system-health',
        title: 'System Health',
        value: '87',
        unit: '%',
        trend: 'down',
        trendValue: '-3% (2h)',
        status: 'warning',
        icon: 'Activity',
        sparklineData: [92, 90, 89, 88, 85, 87, 86, 87]
      }
    ];

    const mockEvents = [
      {
        id: 'evt-001',
        title: 'Multiple Failed Login Attempts Detected',
        description: `Suspicious login activity detected from IP 192.168.1.45\nAttempting to access admin accounts with brute force patterns\nBlocked after 5 failed attempts within 2 minutes`,
        severity: 'critical',
        type: 'authentication',
        source: '192.168.1.45',
        target: 'admin.neurosentinel.local',
        timestamp: new Date(Date.now() - 300000),
        count: 15
      },
      {
        id: 'evt-002',
        title: 'Malware Signature Match in Network Traffic',
        description: `Trojan.Win32.Agent detected in HTTP traffic\nSource attempting to download malicious payload\nConnection terminated and IP quarantined`,
        severity: 'high',
        type: 'malware',
        source: 'external-threat-actor',
        target: '10.0.1.23',
        timestamp: new Date(Date.now() - 450000),
        count: 3
      },
      {
        id: 'evt-003',
        title: 'Unusual EEG Pattern Correlation with Network Access',
        description: `High stress levels detected in user authentication session\nCorrelation with unusual network access patterns\nRecommending additional verification steps`,
        severity: 'medium',
        type: 'authentication',
        source: 'eeg-monitor-001',
        target: 'user-workstation-12',
        timestamp: new Date(Date.now() - 600000),
        count: 1
      },
      {
        id: 'evt-004',
        title: 'DDoS Attack Attempt Mitigated',
        description: `Large volume of requests from multiple sources detected\nTraffic patterns consistent with DDoS attack\nAutomatic rate limiting and IP blocking activated`,
        severity: 'high',
        type: 'ddos',
        source: 'botnet-cluster',
        target: 'web-server-01',
        timestamp: new Date(Date.now() - 750000),
        count: 1247
      },
      {
        id: 'evt-005',
        title: 'Firewall Rule Violation - Port Scan Detected',
        description: `Systematic port scanning activity detected\nScanning common service ports on internal network\nSource IP added to blacklist automatically`,
        severity: 'medium',
        type: 'intrusion',
        source: '203.45.67.89',
        target: '10.0.0.0/24',
        timestamp: new Date(Date.now() - 900000),
        count: 65
      }
    ];

    const mockAlerts = [
      {
        id: 'alert-001',
        title: 'Critical: Advanced Persistent Threat Detected',
        description: `Sophisticated attack campaign identified across multiple systems\nLateral movement patterns detected in network traffic\nImmediate containment and investigation required`,
        priority: 'critical',
        category: 'APT',
        source: 'threat-intelligence',
        affectedAsset: 'Domain Controller',
        timestamp: new Date(Date.now() - 180000),
        actions: ['investigate', 'isolate', 'escalate']
      },
      {
        id: 'alert-002',
        title: 'High: Anomalous EEG Authentication Pattern',
        description: `User authentication with stress indicators above threshold\nPotential coercion or impersonation scenario\nRequires manual verification and security interview`,
        priority: 'high',
        category: 'Biometric',
        source: 'eeg-analytics',
        affectedAsset: 'Executive Workstation',
        timestamp: new Date(Date.now() - 420000),
        actions: ['investigate', 'block']
      },
      {
        id: 'alert-003',
        title: 'Medium: Unusual Network Traffic Pattern',
        description: `Data exfiltration patterns detected in outbound traffic\nLarge file transfers during off-hours\nMonitoring and analysis recommended`,
        priority: 'medium',
        category: 'Data Loss',
        source: 'network-monitor',
        affectedAsset: 'File Server',
        timestamp: new Date(Date.now() - 660000),
        actions: ['investigate', 'block']
      },
      {
        id: 'alert-004',
        title: 'Low: Software Update Available',
        description: `Security patches available for critical systems\nScheduled maintenance window recommended\nNo immediate security impact`,
        priority: 'low',
        category: 'Maintenance',
        source: 'patch-management',
        affectedAsset: 'All Systems',
        timestamp: new Date(Date.now() - 1800000),
        actions: ['investigate']
      }
    ];

    const mockNetworkNodes = [
      {
        id: 'node-fw-01',
        name: 'Main Firewall',
        type: 'firewall',
        zone: 'dmz',
        activeConnections: 1247,
        suspiciousActivity: 23,
        vulnerabilities: 0,
        failedLogins: 0,
        lastActivity: new Date(Date.now() - 30000),
        connections: ['node-rtr-01', 'node-srv-01']
      },
      {
        id: 'node-rtr-01',
        name: 'Core Router',
        type: 'router',
        zone: 'internal',
        activeConnections: 89,
        suspiciousActivity: 5,
        vulnerabilities: 1,
        failedLogins: 0,
        lastActivity: new Date(Date.now() - 15000),
        connections: ['node-fw-01', 'node-ws-01', 'node-srv-02']
      },
      {
        id: 'node-srv-01',
        name: 'Web Server',
        type: 'server',
        zone: 'dmz',
        activeConnections: 456,
        suspiciousActivity: 12,
        vulnerabilities: 2,
        failedLogins: 3,
        lastActivity: new Date(Date.now() - 5000),
        connections: ['node-fw-01', 'node-db-01']
      },
      {
        id: 'node-db-01',
        name: 'Database Server',
        type: 'database',
        zone: 'secure',
        activeConnections: 23,
        suspiciousActivity: 0,
        vulnerabilities: 0,
        failedLogins: 0,
        lastActivity: new Date(Date.now() - 45000),
        connections: ['node-srv-01']
      },
      {
        id: 'node-ws-01',
        name: 'Admin Workstation',
        type: 'workstation',
        zone: 'internal',
        activeConnections: 12,
        suspiciousActivity: 8,
        vulnerabilities: 1,
        failedLogins: 15,
        lastActivity: new Date(Date.now() - 120000),
        connections: ['node-rtr-01']
      },
      {
        id: 'node-mob-01',
        name: 'Mobile Device',
        type: 'mobile',
        zone: 'external',
        activeConnections: 3,
        suspiciousActivity: 2,
        vulnerabilities: 0,
        failedLogins: 1,
        lastActivity: new Date(Date.now() - 300000),
        connections: ['node-fw-01']
      }
    ];

    setDashboardData({
      metrics: mockMetrics,
      events: mockEvents,
      alerts: mockAlerts,
      networkNodes: mockNetworkNodes
    });
  }, []);

  const handleMetricClick = (metric) => {
    console.log('Metric clicked:', metric);
  };

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleAlertAction = (alert, action) => {
    console.log('Alert action:', alert, action);
  };

  const handleAlertDismiss = (alert) => {
    setDashboardData(prev => ({
      ...prev,
      alerts: prev?.alerts?.filter(a => a?.id !== alert?.id)
    }));
  };

  const handleNodeClick = (node) => {
    console.log('Node clicked:', node);
  };

  const handleTimeRangeChange = (timeRange) => {
    setSelectedTimeRange(timeRange);
    console.log('Time range changed:', timeRange);
  };

  const handleSeverityFilterChange = (filters) => {
    setSeverityFilters(filters);
    console.log('Severity filters changed:', filters);
  };

  const handleRefreshToggle = (enabled) => {
    setAutoRefresh(enabled);
    console.log('Auto refresh toggled:', enabled);
  };

  const handleEmergencyMode = (enabled) => {
    setIsEmergencyMode(enabled);
    console.log('Emergency mode toggled:', enabled);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="analyst"
        alertLevel={isEmergencyMode ? 'critical' : 'normal'}
        systemHealth={isEmergencyMode ? 'critical' : 'healthy'}
        onEmergencyMode={handleEmergencyMode}
        onNavigate={() => {}}
        onAlertAcknowledge={() => {}}
      />
      <main className="pt-16">
        <div className="container mx-auto px-6 py-8">
          {/* Global Controls */}
          <div className="mb-8">
            <GlobalControls
              onTimeRangeChange={handleTimeRangeChange}
              onSeverityFilterChange={handleSeverityFilterChange}
              onRefreshToggle={handleRefreshToggle}
              onEmergencyMode={handleEmergencyMode}
              autoRefresh={autoRefresh}
            />
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {dashboardData?.metrics?.map((metric) => (
              <MetricCard
                key={metric?.id}
                title={metric?.title}
                value={metric?.value}
                unit={metric?.unit}
                trend={metric?.trend}
                trendValue={metric?.trendValue}
                status={metric?.status}
                icon={metric?.icon}
                sparklineData={metric?.sparklineData}
                onClick={() => handleMetricClick(metric)}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
            {/* Security Event Timeline - Takes 2/3 width on xl screens */}
            <div className="xl:col-span-2">
              <SecurityEventTimeline
                events={dashboardData?.events}
                onEventClick={handleEventClick}
                autoRefresh={autoRefresh}
              />
            </div>

            {/* Active Alerts Feed - Takes 1/3 width on xl screens */}
            <div className="xl:col-span-1">
              <ActiveAlertsFeed
                alerts={dashboardData?.alerts}
                onAlertAction={handleAlertAction}
                onAlertDismiss={handleAlertDismiss}
              />
            </div>
          </div>

          {/* Network Topology Heat Map */}
          <div className="mb-8">
            <NetworkTopologyHeatMap
              networkData={dashboardData?.networkNodes}
              onNodeClick={handleNodeClick}
              refreshInterval={5000}
            />
          </div>

          {/* Emergency Mode Overlay */}
          {isEmergencyMode && (
            <div className="fixed inset-0 bg-error/20 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="bg-background border-2 border-error rounded-lg p-8 max-w-md mx-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-error/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="AlertTriangle" size={32} color="var(--color-error)" />
                  </div>
                  <h2 className="text-xl font-bold text-error mb-2">Emergency Mode Active</h2>
                  <p className="text-text-secondary mb-6">
                    All non-critical systems have been isolated. Click below to exit emergency mode.
                  </p>
                  <Button
                    variant="destructive"
                    onClick={() => handleEmergencyMode(false)}
                    iconName="ShieldOff"
                    iconPosition="left"
                  >
                    Exit Emergency Mode
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SecurityOperationsCenterSOCCommandDashboard;