import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeviceConnectionStatus = ({ 
  onDeviceConnect,
  onDeviceDisconnect,
  onDeviceReconnect 
}) => {
  const [devices, setDevices] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [connectionStats, setConnectionStats] = useState({
    totalDevices: 0,
    connectedDevices: 0,
    disconnectedDevices: 0,
    lastScan: null
  });

  // Mock EEG devices
  const mockDevices = [
    {
      id: 'openbci_001',
      name: 'OpenBCI Cyton',
      type: 'OpenBCI',
      model: 'Cyton 8-Channel',
      serialNumber: 'OBC-CYT-001',
      firmwareVersion: '3.1.2',
      batteryLevel: 85,
      signalQuality: 'excellent',
      channels: 8,
      sampleRate: 250,
      lastSeen: Date.now() - 5000
    },
    {
      id: 'neurosky_002',
      name: 'NeuroSky MindWave',
      type: 'NeuroSky',
      model: 'MindWave Mobile 2',
      serialNumber: 'NSK-MW2-002',
      firmwareVersion: '2.3.1',
      batteryLevel: 62,
      signalQuality: 'good',
      channels: 1,
      sampleRate: 512,
      lastSeen: Date.now() - 12000
    },
    {
      id: 'emotiv_003',
      name: 'Emotiv EPOC X',
      type: 'Emotiv',
      model: 'EPOC X',
      serialNumber: 'EMT-EPX-003',
      firmwareVersion: '1.4.7',
      batteryLevel: 91,
      signalQuality: 'excellent',
      channels: 14,
      sampleRate: 256,
      lastSeen: Date.now() - 2000
    },
    {
      id: 'muse_004',
      name: 'Muse 2',
      type: 'Muse',
      model: 'Muse 2',
      serialNumber: 'MSE-M2-004',
      firmwareVersion: '4.2.1',
      batteryLevel: 34,
      signalQuality: 'poor',
      channels: 4,
      sampleRate: 256,
      lastSeen: Date.now() - 45000
    }
  ];

  // Initialize devices with random connection states
  useEffect(() => {
    const initialDevices = mockDevices?.map(device => ({
      ...device,
      isConnected: Math.random() > 0.3,
      connectionTime: Math.random() > 0.5 ? Date.now() - Math.random() * 3600000 : null,
      dataPacketsReceived: Math.floor(Math.random() * 10000),
      packetLossRate: Math.random() * 5,
      latency: 10 + Math.random() * 20
    }));

    setDevices(initialDevices);
    updateConnectionStats(initialDevices);
  }, []);

  // Simulate real-time device updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prevDevices => {
        const updatedDevices = prevDevices?.map(device => {
          const timeSinceLastSeen = Date.now() - device?.lastSeen;
          let updates = { ...device };

          if (device?.isConnected) {
            // Update battery level
            if (Math.random() > 0.95) {
              updates.batteryLevel = Math.max(0, device?.batteryLevel - 1);
            }

            // Update signal quality based on various factors
            const qualityFactors = [
              device?.batteryLevel > 20 ? 1 : 0.5,
              timeSinceLastSeen < 30000 ? 1 : 0.7,
              Math.random() > 0.1 ? 1 : 0.3
            ];
            const avgQuality = qualityFactors?.reduce((a, b) => a + b, 0) / qualityFactors?.length;
            
            if (avgQuality > 0.8) updates.signalQuality = 'excellent';
            else if (avgQuality > 0.6) updates.signalQuality = 'good';
            else if (avgQuality > 0.4) updates.signalQuality = 'fair';
            else updates.signalQuality = 'poor';

            // Update data packets
            updates.dataPacketsReceived += Math.floor(Math.random() * 10);
            updates.packetLossRate = Math.max(0, device?.packetLossRate + (Math.random() - 0.5) * 0.5);
            updates.latency = Math.max(5, device?.latency + (Math.random() - 0.5) * 5);

            // Random disconnection
            if (Math.random() > 0.995) {
              updates.isConnected = false;
              updates.connectionTime = null;
            }
          } else {
            // Random reconnection
            if (Math.random() > 0.98) {
              updates.isConnected = true;
              updates.connectionTime = Date.now();
            }
          }

          updates.lastSeen = Date.now() - Math.random() * 10000;
          return updates;
        });

        updateConnectionStats(updatedDevices);
        return updatedDevices;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const updateConnectionStats = (deviceList) => {
    const connected = deviceList?.filter(d => d?.isConnected)?.length;
    const total = deviceList?.length;
    
    setConnectionStats({
      totalDevices: total,
      connectedDevices: connected,
      disconnectedDevices: total - connected,
      lastScan: Date.now()
    });
  };

  const handleDeviceScan = async () => {
    setIsScanning(true);
    // Simulate scanning process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsScanning(false);
    setConnectionStats(prev => ({ ...prev, lastScan: Date.now() }));
  };

  const handleDeviceConnect = async (deviceId) => {
    setDevices(prev => prev?.map(device => 
      device?.id === deviceId 
        ? { ...device, isConnected: true, connectionTime: Date.now() }
        : device
    ));
    onDeviceConnect?.(deviceId);
  };

  const handleDeviceDisconnect = (deviceId) => {
    setDevices(prev => prev?.map(device => 
      device?.id === deviceId 
        ? { ...device, isConnected: false, connectionTime: null }
        : device
    ));
    onDeviceDisconnect?.(deviceId);
  };

  const handleDeviceReconnect = async (deviceId) => {
    // First disconnect, then reconnect
    handleDeviceDisconnect(deviceId);
    await new Promise(resolve => setTimeout(resolve, 1000));
    handleDeviceConnect(deviceId);
    onDeviceReconnect?.(deviceId);
  };

  const getSignalQualityColor = (quality) => {
    switch (quality) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'fair': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const getBatteryColor = (level) => {
    if (level > 60) return 'text-success';
    if (level > 30) return 'text-warning';
    return 'text-error';
  };

  const getBatteryIcon = (level) => {
    if (level > 75) return 'Battery';
    if (level > 50) return 'Battery';
    if (level > 25) return 'Battery';
    return 'Battery';
  };

  return (
    <div className="bg-card rounded-lg border border-subtle p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-text-primary">Device Status</h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full" />
              <span className="text-text-secondary">{connectionStats?.connectedDevices} Connected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-error rounded-full" />
              <span className="text-text-secondary">{connectionStats?.disconnectedDevices} Offline</span>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleDeviceScan}
          loading={isScanning}
          iconName="Search"
          iconPosition="left"
          iconSize={16}
        >
          {isScanning ? 'Scanning...' : 'Scan Devices'}
        </Button>
      </div>
      {/* Connection Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-surface/50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Cpu" size={20} color="var(--color-primary)" />
            <div>
              <div className="text-lg font-semibold text-text-primary">
                {connectionStats?.totalDevices}
              </div>
              <div className="text-sm text-text-secondary">Total Devices</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Wifi" size={20} color="var(--color-success)" />
            <div>
              <div className="text-lg font-semibold text-success">
                {connectionStats?.connectedDevices}
              </div>
              <div className="text-sm text-text-secondary">Connected</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="WifiOff" size={20} color="var(--color-error)" />
            <div>
              <div className="text-lg font-semibold text-error">
                {connectionStats?.disconnectedDevices}
              </div>
              <div className="text-sm text-text-secondary">Offline</div>
            </div>
          </div>
        </div>

        <div className="bg-surface/50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={20} color="var(--color-text-secondary)" />
            <div>
              <div className="text-sm font-semibold text-text-primary">
                {connectionStats?.lastScan 
                  ? new Date(connectionStats.lastScan)?.toLocaleTimeString()
                  : 'Never'
                }
              </div>
              <div className="text-sm text-text-secondary">Last Scan</div>
            </div>
          </div>
        </div>
      </div>
      {/* Device List */}
      <div className="space-y-4">
        {devices?.map(device => (
          <div
            key={device?.id}
            className={`border rounded-lg p-4 transition-all ${
              device?.isConnected 
                ? 'border-success/30 bg-success/5' :'border-error/30 bg-error/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Device Icon and Status */}
                <div className="relative">
                  <Icon 
                    name="Brain" 
                    size={24} 
                    color={device?.isConnected ? 'var(--color-success)' : 'var(--color-error)'} 
                  />
                  <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                    device?.isConnected ? 'bg-success' : 'bg-error'
                  } ${device?.isConnected ? 'animate-pulse' : ''}`} />
                </div>

                {/* Device Info */}
                <div>
                  <h4 className="font-medium text-text-primary">{device?.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>{device?.model}</span>
                    <span>•</span>
                    <span>{device?.channels} channels</span>
                    <span>•</span>
                    <span>{device?.sampleRate} Hz</span>
                  </div>
                </div>
              </div>

              {/* Device Controls */}
              <div className="flex items-center space-x-2">
                {device?.isConnected ? (
                  <>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleDeviceReconnect(device?.id)}
                      iconName="RotateCcw"
                      iconSize={14}
                    >
                      Reconnect
                    </Button>
                    <Button
                      variant="destructive"
                      size="xs"
                      onClick={() => handleDeviceDisconnect(device?.id)}
                      iconName="Unplug"
                      iconSize={14}
                    >
                      Disconnect
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="default"
                    size="xs"
                    onClick={() => handleDeviceConnect(device?.id)}
                    iconName="Plug"
                    iconSize={14}
                  >
                    Connect
                  </Button>
                )}
              </div>
            </div>

            {/* Device Details */}
            {device?.isConnected && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Icon name={getBatteryIcon(device?.batteryLevel)} size={16} />
                  <div>
                    <div className={`text-sm font-medium ${getBatteryColor(device?.batteryLevel)}`}>
                      {device?.batteryLevel}%
                    </div>
                    <div className="text-xs text-text-secondary">Battery</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Icon name="Signal" size={16} />
                  <div>
                    <div className={`text-sm font-medium ${getSignalQualityColor(device?.signalQuality)}`}>
                      {device?.signalQuality}
                    </div>
                    <div className="text-xs text-text-secondary">Signal</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Icon name="Package" size={16} />
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {device?.dataPacketsReceived?.toLocaleString()}
                    </div>
                    <div className="text-xs text-text-secondary">Packets</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Icon name="Timer" size={16} />
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {Math.round(device?.latency)}ms
                    </div>
                    <div className="text-xs text-text-secondary">Latency</div>
                  </div>
                </div>
              </div>
            )}

            {/* Connection Time */}
            {device?.isConnected && device?.connectionTime && (
              <div className="mt-2 text-xs text-text-secondary">
                Connected for {Math.floor((Date.now() - device?.connectionTime) / 60000)} minutes
              </div>
            )}

            {/* Offline Status */}
            {!device?.isConnected && (
              <div className="mt-2 text-xs text-error">
                Last seen {Math.floor((Date.now() - device?.lastSeen) / 1000)} seconds ago
              </div>
            )}
          </div>
        ))}
      </div>
      {/* No Devices Message */}
      {devices?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Search" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
          <h4 className="text-lg font-medium text-text-primary mb-2">No Devices Found</h4>
          <p className="text-text-secondary mb-4">
            No EEG devices are currently detected. Make sure your devices are powered on and in pairing mode.
          </p>
          <Button
            variant="default"
            onClick={handleDeviceScan}
            loading={isScanning}
            iconName="Search"
            iconPosition="left"
          >
            Scan for Devices
          </Button>
        </div>
      )}
    </div>
  );
};

export default DeviceConnectionStatus;