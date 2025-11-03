import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SecurityCorrelationMatrix = ({ 
  onCorrelationAlert,
  onPatternDetected 
}) => {
  const [correlationData, setCorrelationData] = useState([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h');
  const [correlationThreshold, setCorrelationThreshold] = useState(0.7);
  const [detectedPatterns, setDetectedPatterns] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  // EEG states and security events for correlation
  const eegStates = [
    { id: 'high_stress', label: 'High Stress', color: '#FF4757' },
    { id: 'low_alpha', label: 'Low Alpha', color: '#00D4FF' },
    { id: 'high_beta', label: 'High Beta', color: '#2ED573' },
    { id: 'theta_spike', label: 'Theta Spike', color: '#5F27CD' },
    { id: 'attention_drop', label: 'Attention Drop', color: '#FFB800' },
    { id: 'fatigue', label: 'Fatigue', color: '#FF9FF3' }
  ];

  const securityEvents = [
    { id: 'failed_auth', label: 'Failed Auth', color: '#FF4757' },
    { id: 'suspicious_login', label: 'Suspicious Login', color: '#FFB800' },
    { id: 'privilege_escalation', label: 'Privilege Escalation', color: '#8B0000' },
    { id: 'data_access', label: 'Data Access', color: '#00D4FF' },
    { id: 'network_anomaly', label: 'Network Anomaly', color: '#5F27CD' },
    { id: 'policy_violation', label: 'Policy Violation', color: '#FF9FF3' }
  ];

  // Generate correlation matrix data
  useEffect(() => {
    if (!isAnalyzing) return;

    const interval = setInterval(() => {
      const newCorrelationData = [];
      const newPatterns = [];

      eegStates?.forEach(eegState => {
        securityEvents?.forEach(securityEvent => {
          // Generate realistic correlation values
          let correlation = (Math.random() - 0.5) * 2; // -1 to 1
          
          // Add some realistic patterns
          if (eegState?.id === 'high_stress' && securityEvent?.id === 'failed_auth') {
            correlation = 0.6 + Math.random() * 0.3; // Strong positive correlation
          }
          if (eegState?.id === 'attention_drop' && securityEvent?.id === 'suspicious_login') {
            correlation = 0.5 + Math.random() * 0.4; // Moderate positive correlation
          }
          if (eegState?.id === 'fatigue' && securityEvent?.id === 'policy_violation') {
            correlation = 0.4 + Math.random() * 0.3; // Moderate positive correlation
          }
          if (eegState?.id === 'low_alpha' && securityEvent?.id === 'data_access') {
            correlation = -0.3 - Math.random() * 0.3; // Negative correlation
          }

          const correlationEntry = {
            eegState: eegState?.id,
            eegLabel: eegState?.label,
            securityEvent: securityEvent?.id,
            securityLabel: securityEvent?.label,
            correlation: Math.max(-1, Math.min(1, correlation)),
            significance: Math.random(),
            sampleSize: Math.floor(50 + Math.random() * 200),
            timestamp: Date.now()
          };

          newCorrelationData?.push(correlationEntry);

          // Detect significant patterns
          if (Math.abs(correlation) >= correlationThreshold) {
            newPatterns?.push({
              id: `${eegState?.id}_${securityEvent?.id}`,
              eegState: eegState?.label,
              securityEvent: securityEvent?.label,
              correlation: correlation,
              type: correlation > 0 ? 'positive' : 'negative',
              strength: Math.abs(correlation) > 0.8 ? 'strong' : 'moderate',
              timestamp: Date.now(),
              confidence: correlationEntry?.significance
            });
          }
        });
      });

      setCorrelationData(newCorrelationData);
      setDetectedPatterns(newPatterns);

      // Trigger alerts for significant correlations
      newPatterns?.forEach(pattern => {
        if (Math.abs(pattern?.correlation) > 0.8) {
          onCorrelationAlert?.({
            pattern,
            severity: 'high',
            timestamp: Date.now()
          });
        }
      });

      // Trigger pattern detection events
      if (newPatterns?.length > 0) {
        onPatternDetected?.(newPatterns);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isAnalyzing, correlationThreshold, onCorrelationAlert, onPatternDetected]);

  const getCorrelationColor = (correlation) => {
    const intensity = Math.abs(correlation);
    if (correlation > 0) {
      // Positive correlation - shades of red
      return `rgba(255, 71, 87, ${intensity})`;
    } else {
      // Negative correlation - shades of blue
      return `rgba(0, 212, 255, ${intensity})`;
    }
  };

  const getCorrelationStrength = (correlation) => {
    const abs = Math.abs(correlation);
    if (abs >= 0.8) return 'Very Strong';
    if (abs >= 0.6) return 'Strong';
    if (abs >= 0.4) return 'Moderate';
    if (abs >= 0.2) return 'Weak';
    return 'Very Weak';
  };

  const handleThresholdChange = (newThreshold) => {
    setCorrelationThreshold(newThreshold);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Security Correlation Matrix</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={isAnalyzing ? "default" : "outline"}
              size="sm"
              onClick={() => setIsAnalyzing(!isAnalyzing)}
              iconName={isAnalyzing ? "Pause" : "Play"}
              iconPosition="left"
              iconSize={16}
            >
              {isAnalyzing ? 'Analyzing' : 'Paused'}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Time Range:</span>
            <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
              {[
                { id: '15m', label: '15M' },
                { id: '1h', label: '1H' },
                { id: '6h', label: '6H' },
                { id: '24h', label: '24H' }
              ]?.map(range => (
                <Button
                  key={range?.id}
                  variant={selectedTimeRange === range?.id ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setSelectedTimeRange(range?.id)}
                  className="text-xs"
                >
                  {range?.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Correlation Threshold */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Threshold:</span>
            <div className="flex items-center space-x-1">
              <Button
                variant="outline"
                size="xs"
                onClick={() => handleThresholdChange(Math.max(0.1, correlationThreshold - 0.1))}
                disabled={correlationThreshold <= 0.1}
                iconName="Minus"
                iconSize={12}
              />
              <span className="text-sm font-mono text-text-primary min-w-[3rem] text-center">
                {correlationThreshold?.toFixed(1)}
              </span>
              <Button
                variant="outline"
                size="xs"
                onClick={() => handleThresholdChange(Math.min(0.9, correlationThreshold + 0.1))}
                disabled={correlationThreshold >= 0.9}
                iconName="Plus"
                iconSize={12}
              />
            </div>
          </div>

          {/* Pattern Count */}
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} color="var(--color-primary)" />
            <span className="text-sm text-text-secondary">
              {detectedPatterns?.length} patterns detected
            </span>
          </div>
        </div>
      </div>
      {/* Correlation Matrix */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <h4 className="font-medium text-text-primary mb-4">EEG State vs Security Event Correlations</h4>
        
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              <div className="p-2"></div>
              {securityEvents?.map(event => (
                <div key={event?.id} className="p-2 text-center">
                  <div className="text-xs font-medium text-text-primary transform -rotate-45 origin-center">
                    {event?.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Matrix Rows */}
            {eegStates?.map(eegState => (
              <div key={eegState?.id} className="grid grid-cols-7 gap-1 mb-1">
                <div className="p-2 text-right">
                  <span className="text-xs font-medium text-text-primary">
                    {eegState?.label}
                  </span>
                </div>
                {securityEvents?.map(securityEvent => {
                  let correlation = correlationData?.find(
                    item => item?.eegState === eegState?.id && item?.securityEvent === securityEvent?.id
                  );
                  
                  return (
                    <div
                      key={`${eegState?.id}_${securityEvent?.id}`}
                      className="aspect-square p-1 rounded border border-subtle cursor-pointer hover:border-primary transition-all"
                      style={{
                        backgroundColor: correlation ? getCorrelationColor(correlation?.correlation) : 'transparent'
                      }}
                      title={correlation ? 
                        `${eegState?.label} vs ${securityEvent?.label}\nCorrelation: ${correlation?.correlation?.toFixed(3)}\nStrength: ${getCorrelationStrength(correlation?.correlation)}\nSamples: ${correlation?.sampleSize}` 
                        : 'No data'
                      }
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-xs font-mono text-text-primary">
                          {correlation ? correlation?.correlation?.toFixed(2) : '—'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-error rounded" />
              <span className="text-text-secondary">Positive Correlation</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-primary rounded" />
              <span className="text-text-secondary">Negative Correlation</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-text-secondary">Range: -1.0 (strong negative) to +1.0 (strong positive)</span>
            </div>
          </div>
        </div>
      </div>
      {/* Detected Patterns */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <h4 className="font-medium text-text-primary mb-4">Significant Patterns</h4>
        
        {detectedPatterns?.length > 0 ? (
          <div className="space-y-3">
            {detectedPatterns?.slice(0, 10)?.map(pattern => (
              <div
                key={pattern?.id}
                className={`p-4 rounded-lg border ${
                  pattern?.strength === 'strong' ?'border-warning bg-warning/10' :'border-subtle bg-surface/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={pattern?.type === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                      size={16} 
                      color={pattern?.type === 'positive' ? 'var(--color-error)' : 'var(--color-primary)'} 
                    />
                    <div>
                      <div className="font-medium text-text-primary">
                        {pattern?.eegState} → {pattern?.securityEvent}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {pattern?.strength} {pattern?.type} correlation ({pattern?.correlation?.toFixed(3)})
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm font-medium text-text-primary">
                      {Math.abs(pattern?.correlation)?.toFixed(3)}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {new Date(pattern.timestamp)?.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Icon name="Search" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
            <h4 className="text-lg font-medium text-text-primary mb-2">No Significant Patterns</h4>
            <p className="text-text-secondary">
              No correlations above the threshold ({correlationThreshold?.toFixed(1)}) detected in the current time range.
            </p>
          </div>
        )}
      </div>
      {/* Pattern Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card rounded-lg border border-subtle p-4">
          <div className="flex items-center space-x-3">
            <Icon name="TrendingUp" size={20} color="var(--color-success)" />
            <div>
              <div className="text-lg font-semibold text-text-primary">
                {detectedPatterns?.filter(p => p?.type === 'positive')?.length}
              </div>
              <div className="text-sm text-text-secondary">Positive Correlations</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-subtle p-4">
          <div className="flex items-center space-x-3">
            <Icon name="TrendingDown" size={20} color="var(--color-primary)" />
            <div>
              <div className="text-lg font-semibold text-text-primary">
                {detectedPatterns?.filter(p => p?.type === 'negative')?.length}
              </div>
              <div className="text-sm text-text-secondary">Negative Correlations</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-subtle p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Zap" size={20} color="var(--color-warning)" />
            <div>
              <div className="text-lg font-semibold text-text-primary">
                {detectedPatterns?.filter(p => p?.strength === 'strong')?.length}
              </div>
              <div className="text-sm text-text-secondary">Strong Patterns</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityCorrelationMatrix;