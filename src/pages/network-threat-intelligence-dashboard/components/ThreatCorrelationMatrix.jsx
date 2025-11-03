import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThreatCorrelationMatrix = ({ timeRange, selectedSegment }) => {
  const [matrixData, setMatrixData] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [viewMode, setViewMode] = useState('heatmap'); // heatmap, bubble, timeline

  // Mock correlation data
  const mockCorrelationData = [
    {
      attackType: 'SQL Injection',
      networkZones: {
        'DMZ': { count: 45, severity: 'critical', avgConfidence: 92 },
        'Internal': { count: 12, severity: 'high', avgConfidence: 88 },
        'Guest': { count: 8, severity: 'medium', avgConfidence: 75 },
        'IoT': { count: 2, severity: 'low', avgConfidence: 65 }
      }
    },
    {
      attackType: 'Port Scan',
      networkZones: {
        'DMZ': { count: 123, severity: 'high', avgConfidence: 85 },
        'Internal': { count: 34, severity: 'medium', avgConfidence: 78 },
        'Guest': { count: 67, severity: 'high', avgConfidence: 82 },
        'IoT': { count: 89, severity: 'medium', avgConfidence: 71 }
      }
    },
    {
      attackType: 'Brute Force',
      networkZones: {
        'DMZ': { count: 78, severity: 'high', avgConfidence: 90 },
        'Internal': { count: 23, severity: 'medium', avgConfidence: 85 },
        'Guest': { count: 45, severity: 'high', avgConfidence: 87 },
        'IoT': { count: 12, severity: 'low', avgConfidence: 68 }
      }
    },
    {
      attackType: 'Malware',
      networkZones: {
        'DMZ': { count: 15, severity: 'critical', avgConfidence: 95 },
        'Internal': { count: 8, severity: 'critical', avgConfidence: 93 },
        'Guest': { count: 3, severity: 'high', avgConfidence: 89 },
        'IoT': { count: 1, severity: 'medium', avgConfidence: 72 }
      }
    },
    {
      attackType: 'DDoS',
      networkZones: {
        'DMZ': { count: 234, severity: 'critical', avgConfidence: 88 },
        'Internal': { count: 0, severity: 'low', avgConfidence: 0 },
        'Guest': { count: 12, severity: 'medium', avgConfidence: 76 },
        'IoT': { count: 45, severity: 'high', avgConfidence: 83 }
      }
    }
  ];

  const networkZones = ['DMZ', 'Internal', 'Guest', 'IoT'];
  const attackTypes = mockCorrelationData?.map(item => item?.attackType);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#FF4757';
      case 'high': return '#FFB800';
      case 'medium': return '#00D4FF';
      case 'low': return '#2ED573';
      default: return '#94A3B8';
    }
  };

  const getIntensityOpacity = (count, maxCount) => {
    return Math.max(0.1, count / maxCount);
  };

  const maxCount = Math.max(
    ...mockCorrelationData?.flatMap(attack => 
      Object.values(attack?.networkZones)?.map(zone => zone?.count)
    )
  );

  const handleCellClick = (attackType, zone, data) => {
    setSelectedCell({ attackType, zone, data });
  };

  const renderHeatmapView = () => (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th className="p-3 text-left text-sm font-semibold text-text-primary">Attack Type</th>
            {networkZones?.map(zone => (
              <th key={zone} className="p-3 text-center text-sm font-semibold text-text-primary">
                {zone}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {mockCorrelationData?.map((attack, rowIndex) => (
            <tr key={attack?.attackType} className="border-t border-subtle">
              <td className="p-3 text-sm font-medium text-text-primary">
                {attack?.attackType}
              </td>
              {networkZones?.map(zone => {
                const zoneData = attack?.networkZones?.[zone];
                return (
                  <td
                    key={zone}
                    className="p-1"
                  >
                    <div
                      className="relative w-full h-12 rounded cursor-pointer transition-all hover:scale-105"
                      style={{
                        backgroundColor: getSeverityColor(zoneData?.severity),
                        opacity: getIntensityOpacity(zoneData?.count, maxCount)
                      }}
                      onClick={() => handleCellClick(attack?.attackType, zone, zoneData)}
                    >
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <span className="text-xs font-bold">{zoneData?.count}</span>
                        <span className="text-xs opacity-80">{zoneData?.avgConfidence}%</span>
                      </div>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderBubbleView = () => (
    <div className="relative h-96 bg-background rounded-lg border border-subtle p-4">
      <svg width="100%" height="100%" viewBox="0 0 800 300">
        {mockCorrelationData?.map((attack, attackIndex) => 
          networkZones?.map((zone, zoneIndex) => {
            const zoneData = attack?.networkZones?.[zone];
            const x = (zoneIndex + 1) * (800 / (networkZones?.length + 1));
            const y = (attackIndex + 1) * (300 / (mockCorrelationData?.length + 1));
            const radius = Math.max(5, (zoneData?.count / maxCount) * 30);
            
            return (
              <g key={`${attack?.attackType}-${zone}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill={getSeverityColor(zoneData?.severity)}
                  opacity={0.7}
                  className="cursor-pointer hover:opacity-100 transition-opacity"
                  onClick={() => handleCellClick(attack?.attackType, zone, zoneData)}
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {zoneData?.count}
                </text>
              </g>
            );
          })
        )}
        
        {/* Zone Labels */}
        {networkZones?.map((zone, index) => (
          <text
            key={zone}
            x={(index + 1) * (800 / (networkZones?.length + 1))}
            y={20}
            textAnchor="middle"
            fill="var(--color-text-primary)"
            fontSize="12"
            fontWeight="600"
          >
            {zone}
          </text>
        ))}
        
        {/* Attack Type Labels */}
        {mockCorrelationData?.map((attack, index) => (
          <text
            key={attack?.attackType}
            x={20}
            y={(index + 1) * (300 / (mockCorrelationData?.length + 1)) + 4}
            fill="var(--color-text-primary)"
            fontSize="10"
            fontWeight="500"
          >
            {attack?.attackType}
          </text>
        ))}
      </svg>
    </div>
  );

  useEffect(() => {
    setMatrixData(mockCorrelationData);
  }, [timeRange, selectedSegment]);

  return (
    <div className="bg-card rounded-lg border border-subtle p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Grid3X3" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-text-primary">Threat Correlation Matrix</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'heatmap' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('heatmap')}
            iconName="Grid3X3"
            iconSize={16}
          >
            Heatmap
          </Button>
          <Button
            variant={viewMode === 'bubble' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('bubble')}
            iconName="Circle"
            iconSize={16}
          >
            Bubble
          </Button>
        </div>
      </div>
      {/* Matrix Visualization */}
      <div className="mb-4">
        {viewMode === 'heatmap' ? renderHeatmapView() : renderBubbleView()}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-4">
          <span className="text-text-secondary">Severity Levels:</span>
          {['critical', 'high', 'medium', 'low']?.map(severity => (
            <div key={severity} className="flex items-center space-x-1">
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: getSeverityColor(severity) }}
              />
              <span className="text-text-secondary capitalize">{severity}</span>
            </div>
          ))}
        </div>
        <div className="text-text-secondary">
          Size/Opacity indicates attack frequency
        </div>
      </div>
      {/* Selected Cell Details */}
      {selectedCell && (
        <div className="mt-4 p-4 bg-surface rounded-lg border border-subtle">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-semibold text-text-primary">
              {selectedCell?.attackType} in {selectedCell?.zone} Zone
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCell(null)}
              iconName="X"
              iconSize={16}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-background rounded-lg">
              <div className="text-2xl font-bold text-text-primary mb-1">
                {selectedCell?.data?.count}
              </div>
              <div className="text-sm text-text-secondary">Total Attacks</div>
            </div>
            <div className="text-center p-3 bg-background rounded-lg">
              <div 
                className="text-2xl font-bold mb-1"
                style={{ color: getSeverityColor(selectedCell?.data?.severity) }}
              >
                {selectedCell?.data?.severity?.toUpperCase()}
              </div>
              <div className="text-sm text-text-secondary">Severity Level</div>
            </div>
            <div className="text-center p-3 bg-background rounded-lg">
              <div className="text-2xl font-bold text-text-primary mb-1">
                {selectedCell?.data?.avgConfidence}%
              </div>
              <div className="text-sm text-text-secondary">Avg Confidence</div>
            </div>
          </div>

          <div className="mt-4 flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Shield"
              iconSize={14}
            >
              Create Rule
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Search"
              iconSize={14}
            >
              Investigate
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconSize={14}
            >
              Export Data
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatCorrelationMatrix;