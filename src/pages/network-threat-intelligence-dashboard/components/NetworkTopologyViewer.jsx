import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NetworkTopologyViewer = ({ selectedSegment, threatFilter, timeRange }) => {
  const svgRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);

  // Mock network topology data
  const networkNodes = [
    {
      id: 'firewall-01',
      type: 'firewall',
      name: 'Primary Firewall',
      x: 400,
      y: 100,
      status: 'active',
      threatLevel: 'low',
      connections: 45,
      throughput: '2.3 Gbps'
    },
    {
      id: 'switch-core',
      type: 'switch',
      name: 'Core Switch',
      x: 400,
      y: 200,
      status: 'active',
      threatLevel: 'medium',
      connections: 128,
      throughput: '8.7 Gbps'
    },
    {
      id: 'server-web',
      type: 'server',
      name: 'Web Server Cluster',
      x: 200,
      y: 300,
      status: 'active',
      threatLevel: 'high',
      connections: 234,
      throughput: '1.2 Gbps'
    },
    {
      id: 'server-db',
      type: 'server',
      name: 'Database Server',
      x: 600,
      y: 300,
      status: 'active',
      threatLevel: 'critical',
      connections: 89,
      throughput: '890 Mbps'
    },
    {
      id: 'workstation-01',
      type: 'workstation',
      name: 'Admin Workstation',
      x: 100,
      y: 400,
      status: 'active',
      threatLevel: 'low',
      connections: 12,
      throughput: '45 Mbps'
    },
    {
      id: 'iot-sensors',
      type: 'iot',
      name: 'IoT Sensor Network',
      x: 700,
      y: 400,
      status: 'warning',
      threatLevel: 'medium',
      connections: 67,
      throughput: '12 Mbps'
    }
  ];

  const networkConnections = [
    { from: 'firewall-01', to: 'switch-core', traffic: 'high', encrypted: true },
    { from: 'switch-core', to: 'server-web', traffic: 'critical', encrypted: true },
    { from: 'switch-core', to: 'server-db', traffic: 'high', encrypted: true },
    { from: 'switch-core', to: 'workstation-01', traffic: 'medium', encrypted: false },
    { from: 'switch-core', to: 'iot-sensors', traffic: 'low', encrypted: false }
  ];

  const getNodeColor = (threatLevel) => {
    switch (threatLevel) {
      case 'critical': return '#FF4757';
      case 'high': return '#FFB800';
      case 'medium': return '#00D4FF';
      case 'low': return '#2ED573';
      default: return '#94A3B8';
    }
  };

  const getNodeIcon = (type) => {
    switch (type) {
      case 'firewall': return 'Shield';
      case 'switch': return 'Network';
      case 'server': return 'Server';
      case 'workstation': return 'Monitor';
      case 'iot': return 'Cpu';
      default: return 'Circle';
    }
  };

  const getTrafficColor = (traffic) => {
    switch (traffic) {
      case 'critical': return '#FF4757';
      case 'high': return '#FFB800';
      case 'medium': return '#00D4FF';
      case 'low': return '#2ED573';
      default: return '#94A3B8';
    }
  };

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev / 1.2, 0.5));
  };

  const handleResetView = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setSelectedNode(null);
  };

  const refreshTopology = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card rounded-lg border border-subtle p-4 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Network" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-text-primary">Network Topology</h3>
          {isLoading && (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-text-secondary">Updating...</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomOut}
            iconName="ZoomOut"
            iconSize={16}
            disabled={zoomLevel <= 0.5}
          />
          <span className="text-sm text-text-secondary font-mono min-w-12 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomIn}
            iconName="ZoomIn"
            iconSize={16}
            disabled={zoomLevel >= 3}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleResetView}
            iconName="RotateCcw"
            iconSize={16}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={refreshTopology}
            iconName="RefreshCw"
            iconSize={16}
            loading={isLoading}
          />
        </div>
      </div>
      {/* Topology Viewer */}
      <div className="relative bg-background rounded-lg border border-subtle overflow-hidden" style={{ height: '500px' }}>
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox="0 0 800 500"
          className="cursor-move"
          style={{ transform: `scale(${zoomLevel}) translate(${panOffset?.x}px, ${panOffset?.y}px)` }}
        >
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Network Connections */}
          {networkConnections?.map((connection, index) => {
            const fromNode = networkNodes?.find(n => n?.id === connection?.from);
            const toNode = networkNodes?.find(n => n?.id === connection?.to);
            if (!fromNode || !toNode) return null;

            return (
              <g key={index}>
                <line
                  x1={fromNode?.x}
                  y1={fromNode?.y}
                  x2={toNode?.x}
                  y2={toNode?.y}
                  stroke={getTrafficColor(connection?.traffic)}
                  strokeWidth={connection?.traffic === 'critical' ? 4 : connection?.traffic === 'high' ? 3 : 2}
                  strokeDasharray={connection?.encrypted ? '0' : '5,5'}
                  opacity={0.7}
                />
                {/* Traffic Flow Animation */}
                <circle r="3" fill={getTrafficColor(connection?.traffic)}>
                  <animateMotion
                    dur="3s"
                    repeatCount="indefinite"
                    path={`M${fromNode?.x},${fromNode?.y} L${toNode?.x},${toNode?.y}`}
                  />
                </circle>
              </g>
            );
          })}

          {/* Network Nodes */}
          {networkNodes?.map((node) => (
            <g
              key={node?.id}
              transform={`translate(${node?.x}, ${node?.y})`}
              className="cursor-pointer"
              onClick={() => handleNodeClick(node)}
            >
              {/* Node Background */}
              <circle
                r="25"
                fill={selectedNode?.id === node?.id ? 'rgba(0, 212, 255, 0.2)' : 'rgba(26, 35, 50, 0.9)'}
                stroke={getNodeColor(node?.threatLevel)}
                strokeWidth={selectedNode?.id === node?.id ? 3 : 2}
              />
              
              {/* Status Indicator */}
              <circle
                r="4"
                cx="18"
                cy="-18"
                fill={node?.status === 'active' ? '#2ED573' : node?.status === 'warning' ? '#FFB800' : '#FF4757'}
              />

              {/* Node Label */}
              <text
                y="40"
                textAnchor="middle"
                fill="var(--color-text-primary)"
                fontSize="12"
                fontFamily="Inter, sans-serif"
              >
                {node?.name}
              </text>

              {/* Threat Level Indicator */}
              <text
                y="55"
                textAnchor="middle"
                fill={getNodeColor(node?.threatLevel)}
                fontSize="10"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
              >
                {node?.threatLevel?.toUpperCase()}
              </text>
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-surface/95 backdrop-blur-sm rounded-lg border border-subtle p-3">
          <h4 className="text-sm font-semibold text-text-primary mb-2">Threat Levels</h4>
          <div className="space-y-1">
            {['critical', 'high', 'medium', 'low']?.map((level) => (
              <div key={level} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getNodeColor(level) }}
                />
                <span className="text-xs text-text-secondary capitalize">{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Node Details Panel */}
      {selectedNode && (
        <div className="mt-4 bg-surface rounded-lg border border-subtle p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <Icon name={getNodeIcon(selectedNode?.type)} size={20} color={getNodeColor(selectedNode?.threatLevel)} />
              <h4 className="text-lg font-semibold text-text-primary">{selectedNode?.name}</h4>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedNode(null)}
              iconName="X"
              iconSize={16}
            />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-xs text-text-secondary">Status</span>
              <p className="text-sm font-medium text-text-primary capitalize">{selectedNode?.status}</p>
            </div>
            <div>
              <span className="text-xs text-text-secondary">Threat Level</span>
              <p className="text-sm font-medium" style={{ color: getNodeColor(selectedNode?.threatLevel) }}>
                {selectedNode?.threatLevel?.toUpperCase()}
              </p>
            </div>
            <div>
              <span className="text-xs text-text-secondary">Connections</span>
              <p className="text-sm font-medium text-text-primary">{selectedNode?.connections}</p>
            </div>
            <div>
              <span className="text-xs text-text-secondary">Throughput</span>
              <p className="text-sm font-medium text-text-primary">{selectedNode?.throughput}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkTopologyViewer;