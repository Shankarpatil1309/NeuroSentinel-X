import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const NetworkTopologyHeatMap = ({ networkData = [], onNodeClick, refreshInterval = 5000 }) => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [heatmapData, setHeatmapData] = useState([]);

  useEffect(() => {
    // Process network data into heatmap format
    const processedData = networkData?.map(node => ({
      ...node,
      threatLevel: calculateThreatLevel(node),
      position: node?.position || generatePosition(node?.id)
    }));
    setHeatmapData(processedData);
  }, [networkData]);

  const calculateThreatLevel = (node) => {
    const factors = [
      node?.activeConnections || 0,
      node?.suspiciousActivity || 0,
      node?.vulnerabilities || 0,
      node?.failedLogins || 0
    ];
    const total = factors?.reduce((sum, factor) => sum + factor, 0);
    return Math.min(100, Math.max(0, total));
  };

  const generatePosition = (id) => {
    // Generate consistent positions based on node ID
    const hash = id?.split('')?.reduce((a, b) => {
      a = ((a << 5) - a) + b?.charCodeAt(0);
      return a & a;
    }, 0);
    return {
      x: Math.abs(hash % 80) + 10,
      y: Math.abs((hash >> 8) % 60) + 20
    };
  };

  const getThreatColor = (threatLevel) => {
    if (threatLevel >= 80) return '#FF4757'; // critical-red
    if (threatLevel >= 60) return '#FFB800'; // amber
    if (threatLevel >= 40) return '#00D4FF'; // electric-blue
    if (threatLevel >= 20) return '#2ED573'; // vibrant-green
    return '#94A3B8'; // blue-gray-400
  };

  const getZoneColor = (zone) => {
    switch (zone) {
      case 'dmz': return '#FFB800';
      case 'internal': return '#2ED573';
      case 'external': return '#FF4757';
      case 'secure': return '#00D4FF';
      default: return '#94A3B8';
    }
  };

  const getNodeIcon = (type) => {
    switch (type) {
      case 'server': return 'Server';
      case 'workstation': return 'Monitor';
      case 'router': return 'Router';
      case 'firewall': return 'Shield';
      case 'database': return 'Database';
      case 'mobile': return 'Smartphone';
      default: return 'Circle';
    }
  };

  const handleNodeClick = (node) => {
    setSelectedNode(selectedNode?.id === node?.id ? null : node);
    onNodeClick?.(node);
  };

  const zones = [...new Set(heatmapData.map(node => node.zone))];

  return (
    <div className="bg-surface rounded-lg border border-subtle">
      <div className="p-4 border-b border-subtle">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">Network Topology Heat Map</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-text-secondary">Threat Level:</span>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#2ED573' }} />
                <span className="text-xs text-text-secondary">Low</span>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFB800' }} />
                <span className="text-xs text-text-secondary">High</span>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF4757' }} />
                <span className="text-xs text-text-secondary">Critical</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-success">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-xs font-medium">Live</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="relative bg-background rounded-lg border border-subtle" style={{ height: '400px' }}>
          {/* Zone backgrounds */}
          {zones?.map(zone => (
            <div
              key={zone}
              className="absolute rounded-lg border-2 border-dashed opacity-20"
              style={{
                borderColor: getZoneColor(zone),
                backgroundColor: getZoneColor(zone),
                left: `${zone === 'dmz' ? '5%' : zone === 'internal' ? '30%' : zone === 'external' ? '70%' : '50%'}`,
                top: `${zone === 'secure' ? '10%' : '20%'}`,
                width: '25%',
                height: '60%'
              }}
            />
          ))}

          {/* Network nodes */}
          {heatmapData?.map((node) => (
            <div
              key={node?.id}
              className="absolute cursor-pointer transition-transform hover:scale-110"
              style={{
                left: `${node?.position?.x}%`,
                top: `${node?.position?.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => handleNodeClick(node)}
            >
              <div
                className={`relative p-2 rounded-full border-2 ${
                  selectedNode?.id === node?.id ? 'ring-2 ring-primary' : ''
                }`}
                style={{
                  backgroundColor: getThreatColor(node?.threatLevel),
                  borderColor: getThreatColor(node?.threatLevel)
                }}
              >
                <Icon 
                  name={getNodeIcon(node?.type)} 
                  size={16} 
                  color="white"
                />
                {node?.threatLevel >= 80 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse" />
                )}
              </div>
              
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 text-xs text-center">
                <div className="bg-background px-2 py-1 rounded border border-subtle shadow-sm">
                  <div className="font-medium text-text-primary">{node?.name}</div>
                  <div className="text-text-secondary">{node?.threatLevel}% risk</div>
                </div>
              </div>
            </div>
          ))}

          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {heatmapData?.map((node) => 
              node?.connections?.map((connectionId) => {
                const targetNode = heatmapData?.find(n => n?.id === connectionId);
                if (!targetNode) return null;
                
                return (
                  <line
                    key={`${node?.id}-${connectionId}`}
                    x1={`${node?.position?.x}%`}
                    y1={`${node?.position?.y}%`}
                    x2={`${targetNode?.position?.x}%`}
                    y2={`${targetNode?.position?.y}%`}
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                );
              })
            )}
          </svg>
        </div>

        {/* Zone legend */}
        <div className="mt-4 flex flex-wrap gap-4">
          {zones?.map(zone => (
            <div key={zone} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded border"
                style={{ backgroundColor: getZoneColor(zone) }}
              />
              <span className="text-xs text-text-secondary capitalize">{zone} Zone</span>
            </div>
          ))}
        </div>

        {/* Selected node details */}
        {selectedNode && (
          <div className="mt-4 p-3 bg-background rounded-lg border border-subtle">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-text-primary">{selectedNode?.name}</h4>
              <span 
                className="px-2 py-1 rounded text-xs font-medium text-white"
                style={{ backgroundColor: getThreatColor(selectedNode?.threatLevel) }}
              >
                {selectedNode?.threatLevel}% Risk
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-text-secondary">Type:</span>
                <span className="ml-2 text-text-primary">{selectedNode?.type}</span>
              </div>
              <div>
                <span className="text-text-secondary">Zone:</span>
                <span className="ml-2 text-text-primary capitalize">{selectedNode?.zone}</span>
              </div>
              <div>
                <span className="text-text-secondary">Active Connections:</span>
                <span className="ml-2 text-text-primary">{selectedNode?.activeConnections || 0}</span>
              </div>
              <div>
                <span className="text-text-secondary">Last Activity:</span>
                <span className="ml-2 text-text-primary font-mono">
                  {new Date(selectedNode.lastActivity)?.toLocaleTimeString('en-US', { hour12: false })}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NetworkTopologyHeatMap;