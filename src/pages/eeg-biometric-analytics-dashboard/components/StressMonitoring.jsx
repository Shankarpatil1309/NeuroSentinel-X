import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StressMonitoring = ({ 
  onStressAlert,
  onThresholdUpdate,
  alertThreshold = 70 
}) => {
  const [currentStress, setCurrentStress] = useState(0);
  const [stressHistory, setStressHistory] = useState([]);
  const [stressLevel, setStressLevel] = useState('normal');
  const [alertsToday, setAlertsToday] = useState(0);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [stressFactors, setStressFactors] = useState({});

  // Stress level thresholds
  const stressThresholds = {
    low: { min: 0, max: 30, color: '#2ED573', label: 'Low' },
    normal: { min: 30, max: 50, color: '#00D4FF', label: 'Normal' },
    elevated: { min: 50, max: 70, color: '#FFB800', label: 'Elevated' },
    high: { min: 70, max: 85, color: '#FF4757', label: 'High' },
    critical: { min: 85, max: 100, color: '#8B0000', label: 'Critical' }
  };

  // Generate realistic stress monitoring data
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const timestamp = Date.now();
      const hour = new Date()?.getHours();
      
      // Simulate stress patterns based on time of day and random factors
      let baseStress = 25;
      
      // Time-based stress patterns
      if (hour >= 9 && hour <= 11) baseStress += 15; // Morning meetings
      if (hour >= 14 && hour <= 16) baseStress += 10; // Afternoon focus
      if (hour >= 17 && hour <= 19) baseStress += 20; // End of day pressure
      
      // Add random variations and events
      const randomFactor = (Math.random() - 0.5) * 20;
      const eventStress = Math.random() > 0.9 ? 25 : 0; // Random stress events
      
      const newStress = Math.max(0, Math.min(100, baseStress + randomFactor + eventStress));
      
      setCurrentStress(newStress);

      // Determine stress level
      let level = 'normal';
      Object.entries(stressThresholds)?.forEach(([key, threshold]) => {
        if (newStress >= threshold?.min && newStress < threshold?.max) {
          level = key;
        }
      });
      setStressLevel(level);

      // Generate stress factors
      const factors = {
        cognitive_load: Math.max(0, Math.min(100, 40 + (Math.random() - 0.5) * 30)),
        emotional_state: Math.max(0, Math.min(100, 35 + (Math.random() - 0.5) * 25)),
        physical_tension: Math.max(0, Math.min(100, 30 + (Math.random() - 0.5) * 20)),
        environmental: Math.max(0, Math.min(100, 25 + (Math.random() - 0.5) * 15)),
        workload: Math.max(0, Math.min(100, 45 + (Math.random() - 0.5) * 35))
      };
      setStressFactors(factors);

      // Check for stress alerts
      if (newStress >= alertThreshold && level !== 'normal' && level !== 'low') {
        setAlertsToday(prev => prev + 1);
        onStressAlert?.({
          level: newStress,
          category: level,
          timestamp,
          factors
        });
      }

      // Update history
      const newDataPoint = {
        timestamp,
        time: new Date(timestamp)?.toLocaleTimeString(),
        stress: newStress,
        cognitive: factors?.cognitive_load,
        emotional: factors?.emotional_state,
        physical: factors?.physical_tension,
        threshold: alertThreshold
      };

      setStressHistory(prev => {
        const updated = [...prev, newDataPoint];
        return updated?.slice(-60); // Keep last 60 points (5 minutes at 5-second intervals)
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isMonitoring, alertThreshold, onStressAlert]);

  const getStressColor = (stress) => {
    const threshold = Object.values(stressThresholds)?.find(t => 
      stress >= t?.min && stress < t?.max
    );
    return threshold?.color || '#94A3B8';
  };

  const getStressIcon = (level) => {
    switch (level) {
      case 'low': return 'Smile';
      case 'normal': return 'Meh';
      case 'elevated': return 'Frown';
      case 'high': return 'AlertTriangle';
      case 'critical': return 'AlertOctagon';
      default: return 'Activity';
    }
  };

  const handleThresholdChange = (newThreshold) => {
    onThresholdUpdate?.(newThreshold);
  };

  return (
    <div className="space-y-6">
      {/* Current Stress Status */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Stress Monitoring</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={isMonitoring ? "default" : "outline"}
              size="sm"
              onClick={() => setIsMonitoring(!isMonitoring)}
              iconName={isMonitoring ? "Pause" : "Play"}
              iconPosition="left"
              iconSize={16}
            >
              {isMonitoring ? 'Monitoring' : 'Paused'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stress Level Indicator */}
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 mb-4">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
                {/* Background segments */}
                {Object.entries(stressThresholds)?.map(([key, threshold], index) => {
                  const startAngle = (threshold?.min / 100) * 2 * Math.PI - Math.PI / 2;
                  const endAngle = (threshold?.max / 100) * 2 * Math.PI - Math.PI / 2;
                  const largeArcFlag = endAngle - startAngle <= Math.PI ? "0" : "1";
                  
                  const startX = 80 + 60 * Math.cos(startAngle);
                  const startY = 80 + 60 * Math.sin(startAngle);
                  const endX = 80 + 60 * Math.cos(endAngle);
                  const endY = 80 + 60 * Math.sin(endAngle);

                  return (
                    <path
                      key={key}
                      d={`M 80 80 L ${startX} ${startY} A 60 60 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                      fill={threshold?.color}
                      opacity={stressLevel === key ? 1 : 0.2}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                  );
                })}
                
                {/* Current stress indicator */}
                <circle
                  cx={80 + 60 * Math.cos((currentStress / 100) * 2 * Math.PI - Math.PI / 2)}
                  cy={80 + 60 * Math.sin((currentStress / 100) * 2 * Math.PI - Math.PI / 2)}
                  r="4"
                  fill="#FFFFFF"
                  stroke={getStressColor(currentStress)}
                  strokeWidth="2"
                />
              </svg>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Icon 
                  name={getStressIcon(stressLevel)} 
                  size={32} 
                  color={getStressColor(currentStress)} 
                />
                <span className="text-2xl font-bold text-text-primary mt-2">
                  {Math.round(currentStress)}%
                </span>
                <span className="text-sm font-medium capitalize" style={{ color: getStressColor(currentStress) }}>
                  {stressThresholds?.[stressLevel]?.label}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-surface/50 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-text-primary">{alertsToday}</div>
                <div className="text-xs text-text-secondary">Alerts Today</div>
              </div>
              <div className="bg-surface/50 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-text-primary">{alertThreshold}%</div>
                <div className="text-xs text-text-secondary">Alert Threshold</div>
              </div>
            </div>
          </div>

          {/* Stress Factors Breakdown */}
          <div className="space-y-4">
            <h4 className="font-medium text-text-primary">Stress Factors</h4>
            
            {Object.entries(stressFactors)?.map(([factor, value]) => (
              <div key={factor} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary capitalize">
                    {factor?.replace('_', ' ')}
                  </span>
                  <span className="text-sm font-medium text-text-primary">
                    {Math.round(value)}%
                  </span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${value}%`,
                      backgroundColor: getStressColor(value)
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Threshold Adjustment */}
            <div className="mt-6 pt-4 border-t border-subtle">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Alert Threshold</span>
                <span className="text-sm font-medium text-text-primary">{alertThreshold}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleThresholdChange(Math.max(50, alertThreshold - 5))}
                  disabled={alertThreshold <= 50}
                  iconName="Minus"
                  iconSize={12}
                />
                <div className="flex-1 bg-surface rounded-full h-2 relative">
                  <div
                    className="bg-warning h-2 rounded-full transition-all duration-300"
                    style={{ width: `${alertThreshold}%` }}
                  />
                </div>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleThresholdChange(Math.min(90, alertThreshold + 5))}
                  disabled={alertThreshold >= 90}
                  iconName="Plus"
                  iconSize={12}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Stress History Chart */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Stress Timeline</h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stressHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="time"
                stroke="#94A3B8"
                fontSize={10}
                interval="preserveStartEnd"
              />
              <YAxis
                stroke="#94A3B8"
                fontSize={10}
                domain={[0, 100]}
                label={{ value: 'Stress Level %', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-text-primary)'
                }}
                formatter={(value, name) => [
                  `${value?.toFixed(1)}%`,
                  name === 'stress' ? 'Overall Stress' :
                  name === 'cognitive' ? 'Cognitive Load' :
                  name === 'emotional' ? 'Emotional State' :
                  name === 'physical' ? 'Physical Tension' : name
                ]}
              />
              
              {/* Threshold lines */}
              <ReferenceLine y={alertThreshold} stroke="#FFB800" strokeDasharray="5 5" />
              <ReferenceLine y={85} stroke="#FF4757" strokeDasharray="3 3" />
              
              {/* Stress lines */}
              <Line
                type="monotone"
                dataKey="stress"
                stroke="#00D4FF"
                strokeWidth={2}
                dot={false}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="cognitive"
                stroke="#5F27CD"
                strokeWidth={1}
                dot={false}
                strokeOpacity={0.7}
              />
              <Line
                type="monotone"
                dataKey="emotional"
                stroke="#FF4757"
                strokeWidth={1}
                dot={false}
                strokeOpacity={0.7}
              />
              <Line
                type="monotone"
                dataKey="physical"
                stroke="#2ED573"
                strokeWidth={1}
                dot={false}
                strokeOpacity={0.7}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-primary" />
            <span className="text-text-secondary">Overall Stress</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5" style={{ backgroundColor: '#5F27CD' }} />
            <span className="text-text-secondary">Cognitive Load</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-error" />
            <span className="text-text-secondary">Emotional State</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-success" />
            <span className="text-text-secondary">Physical Tension</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-warning border-dashed border-t" />
            <span className="text-text-secondary">Alert Threshold</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StressMonitoring;