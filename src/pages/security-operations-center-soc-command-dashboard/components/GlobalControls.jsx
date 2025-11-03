import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const GlobalControls = ({ 
  onTimeRangeChange, 
  onSeverityFilterChange, 
  onRefreshToggle, 
  onEmergencyMode,
  autoRefresh = true,
  refreshInterval = 5000 
}) => {
  const [timeRange, setTimeRange] = useState('15min');
  const [severityFilters, setSeverityFilters] = useState({
    critical: true,
    high: true,
    medium: true,
    low: true
  });
  const [isAutoRefresh, setIsAutoRefresh] = useState(autoRefresh);
  const [refreshCountdown, setRefreshCountdown] = useState(refreshInterval / 1000);
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);

  const timeRangeOptions = [
    { value: '15min', label: 'Last 15 minutes' },
    { value: '1hr', label: 'Last 1 hour' },
    { value: '4hr', label: 'Last 4 hours' },
    { value: '12hr', label: 'Last 12 hours' },
    { value: '24hr', label: 'Last 24 hours' },
    { value: 'custom', label: 'Custom Range' }
  ];

  useEffect(() => {
    let interval;
    if (isAutoRefresh && !isEmergencyMode) {
      interval = setInterval(() => {
        setRefreshCountdown(prev => {
          if (prev <= 1) {
            return refreshInterval / 1000;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isAutoRefresh, refreshInterval, isEmergencyMode]);

  const handleTimeRangeChange = (value) => {
    setTimeRange(value);
    onTimeRangeChange?.(value);
  };

  const handleSeverityToggle = (severity) => {
    const newFilters = {
      ...severityFilters,
      [severity]: !severityFilters?.[severity]
    };
    setSeverityFilters(newFilters);
    onSeverityFilterChange?.(newFilters);
  };

  const handleRefreshToggle = () => {
    const newAutoRefresh = !isAutoRefresh;
    setIsAutoRefresh(newAutoRefresh);
    onRefreshToggle?.(newAutoRefresh);
    if (newAutoRefresh) {
      setRefreshCountdown(refreshInterval / 1000);
    }
  };

  const handleEmergencyToggle = () => {
    const newEmergencyMode = !isEmergencyMode;
    setIsEmergencyMode(newEmergencyMode);
    onEmergencyMode?.(newEmergencyMode);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-error border-error bg-error/10';
      case 'high': return 'text-warning border-warning bg-warning/10';
      case 'medium': return 'text-accent border-accent bg-accent/10';
      case 'low': return 'text-success border-success bg-success/10';
      default: return 'text-text-secondary border-subtle bg-surface';
    }
  };

  const activeSeverityCount = Object.values(severityFilters)?.filter(Boolean)?.length;

  return (
    <div className={`p-4 rounded-lg border transition-security ${
      isEmergencyMode ? 'bg-error/10 border-error' : 'bg-surface border-subtle'
    }`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Time Range Selector */}
        <div className="flex items-center space-x-3">
          <Icon name="Clock" size={20} color="var(--color-text-secondary)" />
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={handleTimeRangeChange}
            className="min-w-40"
          />
        </div>

        {/* Severity Filter Toggles */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary mr-2">Severity:</span>
          {Object.entries(severityFilters)?.map(([severity, isActive]) => (
            <Button
              key={severity}
              variant={isActive ? "default" : "outline"}
              size="xs"
              onClick={() => handleSeverityToggle(severity)}
              className={`${getSeverityColor(severity)} ${
                isActive ? 'opacity-100' : 'opacity-50'
              }`}
            >
              {severity?.toUpperCase()}
            </Button>
          ))}
          <span className="text-xs text-text-secondary ml-2">
            ({activeSeverityCount}/4 active)
          </span>
        </div>

        {/* Auto-refresh Controls */}
        <div className="flex items-center space-x-3">
          <Button
            variant={isAutoRefresh ? "default" : "outline"}
            size="sm"
            onClick={handleRefreshToggle}
            iconName={isAutoRefresh ? "Pause" : "Play"}
            iconPosition="left"
            iconSize={16}
            className={isAutoRefresh ? "text-success" : "text-text-secondary"}
          >
            Auto-refresh
          </Button>
          
          {isAutoRefresh && !isEmergencyMode && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-background rounded border border-subtle">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-xs font-mono text-text-secondary">
                Next: {refreshCountdown}s
              </span>
            </div>
          )}
        </div>

        {/* Emergency Mode Toggle */}
        <div className="flex items-center space-x-3">
          <Button
            variant={isEmergencyMode ? "destructive" : "outline"}
            size="sm"
            onClick={handleEmergencyToggle}
            iconName={isEmergencyMode ? "ShieldOff" : "Shield"}
            iconPosition="left"
            iconSize={16}
            className="font-medium"
          >
            {isEmergencyMode ? 'EXIT EMERGENCY' : 'EMERGENCY MODE'}
          </Button>
          
          {isEmergencyMode && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-error/20 rounded border border-error">
              <Icon name="AlertTriangle" size={16} color="var(--color-error)" />
              <span className="text-xs font-medium text-error">
                EMERGENCY ACTIVE
              </span>
            </div>
          )}
        </div>

        {/* System Status Indicator */}
        <div className="flex items-center space-x-2 px-3 py-1 bg-background rounded border border-subtle">
          <Icon 
            name="Activity" 
            size={16} 
            color={isEmergencyMode ? "var(--color-error)" : "var(--color-success)"} 
          />
          <span className={`text-xs font-medium ${
            isEmergencyMode ? 'text-error' : 'text-success'
          }`}>
            {isEmergencyMode ? 'EMERGENCY' : 'OPERATIONAL'}
          </span>
        </div>
      </div>
      {/* Emergency Mode Banner */}
      {isEmergencyMode && (
        <div className="mt-4 p-3 bg-error/20 border border-error rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
            <div>
              <h4 className="text-sm font-medium text-error">Emergency Mode Active</h4>
              <p className="text-xs text-error/80 mt-1">
                All non-critical systems have been isolated. Manual intervention required for system recovery.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalControls;