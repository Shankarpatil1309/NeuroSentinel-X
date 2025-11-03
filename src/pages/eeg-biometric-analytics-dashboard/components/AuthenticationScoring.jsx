import React, { useState, useEffect } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AuthenticationScoring = ({ 
  userId = 'user_001',
  onThresholdChange,
  onAuthenticationEvent 
}) => {
  const [confidenceScore, setConfidenceScore] = useState(0);
  const [historicalData, setHistoricalData] = useState([]);
  const [authenticationStatus, setAuthenticationStatus] = useState('pending');
  const [stressLevel, setStressLevel] = useState(0);
  const [threshold, setThreshold] = useState(75);
  const [isCalibrating, setIsCalibrating] = useState(false);

  // Authentication metrics
  const [metrics, setMetrics] = useState({
    totalAttempts: 0,
    successfulAuth: 0,
    failedAuth: 0,
    averageConfidence: 0,
    lastAuthTime: null,
    consecutiveFailures: 0
  });

  // Generate realistic authentication scoring data
  useEffect(() => {
    const interval = setInterval(() => {
      const timestamp = Date.now();
      
      // Simulate EEG-based confidence calculation
      const baseConfidence = 60 + Math.random() * 30;
      const stressImpact = Math.max(0, Math.random() * 20 - 10);
      const timeOfDayFactor = Math.sin((new Date()?.getHours() - 6) * Math.PI / 12) * 5;
      
      const newConfidence = Math.max(0, Math.min(100, 
        baseConfidence - stressImpact + timeOfDayFactor + (Math.random() - 0.5) * 10
      ));

      const newStressLevel = Math.max(0, Math.min(100,
        30 + Math.sin(timestamp * 0.001) * 20 + (Math.random() - 0.5) * 15
      ));

      setConfidenceScore(newConfidence);
      setStressLevel(newStressLevel);

      // Determine authentication status
      let status = 'pending';
      if (newConfidence >= threshold) {
        status = 'authenticated';
      } else if (newConfidence >= threshold - 15) {
        status = 'verification_needed';
      } else {
        status = 'rejected';
      }
      setAuthenticationStatus(status);

      // Update historical data
      const newDataPoint = {
        timestamp,
        time: new Date(timestamp)?.toLocaleTimeString(),
        confidence: newConfidence,
        stress: newStressLevel,
        threshold: threshold,
        status: status
      };

      setHistoricalData(prev => {
        const updated = [...prev, newDataPoint];
        return updated?.slice(-50); // Keep last 50 points
      });

      // Update metrics
      setMetrics(prev => ({
        ...prev,
        averageConfidence: prev?.averageConfidence === 0 
          ? newConfidence 
          : (prev?.averageConfidence * 0.9 + newConfidence * 0.1),
        lastAuthTime: status === 'authenticated' ? timestamp : prev?.lastAuthTime,
        consecutiveFailures: status === 'rejected' ? prev?.consecutiveFailures + 1 : 0
      }));

      // Trigger authentication event
      if (status !== 'pending') {
        onAuthenticationEvent?.({
          userId,
          confidence: newConfidence,
          status,
          timestamp,
          stressLevel: newStressLevel
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [threshold, userId, onAuthenticationEvent]);

  const handleThresholdChange = (newThreshold) => {
    setThreshold(newThreshold);
    onThresholdChange?.(newThreshold);
  };

  const handleCalibration = async () => {
    setIsCalibrating(true);
    // Simulate calibration process
    await new Promise(resolve => setTimeout(resolve, 5000));
    setIsCalibrating(false);
    
    // Reset metrics after calibration
    setMetrics(prev => ({
      ...prev,
      totalAttempts: 0,
      successfulAuth: 0,
      failedAuth: 0,
      consecutiveFailures: 0
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'authenticated': return 'text-success';
      case 'verification_needed': return 'text-warning';
      case 'rejected': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'authenticated': return 'CheckCircle';
      case 'verification_needed': return 'AlertCircle';
      case 'rejected': return 'XCircle';
      default: return 'Clock';
    }
  };

  const getConfidenceLevel = (score) => {
    if (score >= 90) return { level: 'Very High', color: 'text-success' };
    if (score >= 75) return { level: 'High', color: 'text-success' };
    if (score >= 60) return { level: 'Medium', color: 'text-warning' };
    if (score >= 40) return { level: 'Low', color: 'text-warning' };
    return { level: 'Very Low', color: 'text-error' };
  };

  const confidenceLevel = getConfidenceLevel(confidenceScore);

  return (
    <div className="space-y-6">
      {/* Current Authentication Status */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Authentication Status</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCalibration}
            loading={isCalibrating}
            iconName="Target"
            iconPosition="left"
            iconSize={16}
          >
            {isCalibrating ? 'Calibrating...' : 'Recalibrate'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Confidence Score Gauge */}
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                {/* Background circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Progress circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke={confidenceScore >= threshold ? '#2ED573' : confidenceScore >= threshold - 15 ? '#FFB800' : '#FF4757'}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - confidenceScore / 100)}`}
                  className="transition-all duration-1000"
                />
                {/* Threshold marker */}
                <circle
                  cx={60 + 50 * Math.cos((threshold / 100) * 2 * Math.PI - Math.PI / 2)}
                  cy={60 + 50 * Math.sin((threshold / 100) * 2 * Math.PI - Math.PI / 2)}
                  r="3"
                  fill="#00D4FF"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-text-primary">
                  {Math.round(confidenceScore)}%
                </span>
                <span className={`text-xs font-medium ${confidenceLevel?.color}`}>
                  {confidenceLevel?.level}
                </span>
              </div>
            </div>

            <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              authenticationStatus === 'authenticated' ? 'bg-success/20 text-success' :
              authenticationStatus === 'verification_needed' ? 'bg-warning/20 text-warning' :
              authenticationStatus === 'rejected'? 'bg-error/20 text-error' : 'bg-muted/20 text-text-secondary'
            }`}>
              <Icon name={getStatusIcon(authenticationStatus)} size={16} />
              <span className="font-medium capitalize">
                {authenticationStatus?.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Status Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Brain" size={16} color="var(--color-primary)" />
                  <span className="text-sm text-text-secondary">Confidence</span>
                </div>
                <span className="text-lg font-semibold text-text-primary">
                  {Math.round(confidenceScore)}%
                </span>
              </div>

              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Zap" size={16} color="var(--color-warning)" />
                  <span className="text-sm text-text-secondary">Stress Level</span>
                </div>
                <span className="text-lg font-semibold text-text-primary">
                  {Math.round(stressLevel)}%
                </span>
              </div>

              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Target" size={16} color="var(--color-accent)" />
                  <span className="text-sm text-text-secondary">Threshold</span>
                </div>
                <span className="text-lg font-semibold text-text-primary">
                  {threshold}%
                </span>
              </div>

              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Clock" size={16} color="var(--color-text-secondary)" />
                  <span className="text-sm text-text-secondary">Last Auth</span>
                </div>
                <span className="text-sm font-semibold text-text-primary">
                  {metrics?.lastAuthTime 
                    ? new Date(metrics.lastAuthTime)?.toLocaleTimeString()
                    : 'Never'
                  }
                </span>
              </div>
            </div>

            {/* Threshold Adjustment */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Authentication Threshold</span>
                <span className="text-sm font-medium text-text-primary">{threshold}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleThresholdChange(Math.max(50, threshold - 5))}
                  disabled={threshold <= 50}
                  iconName="Minus"
                  iconSize={12}
                />
                <div className="flex-1 bg-surface rounded-full h-2 relative">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${threshold}%` }}
                  />
                </div>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleThresholdChange(Math.min(95, threshold + 5))}
                  disabled={threshold >= 95}
                  iconName="Plus"
                  iconSize={12}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Historical Trends */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Confidence Trends</h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historicalData}>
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
                label={{ value: 'Confidence %', angle: -90, position: 'insideLeft' }}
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
                  name === 'confidence' ? 'Confidence' : name === 'stress' ? 'Stress' : 'Threshold'
                ]}
              />
              
              <Area
                type="monotone"
                dataKey="confidence"
                stroke="#00D4FF"
                fill="rgba(0, 212, 255, 0.1)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="threshold"
                stroke="#FFB800"
                strokeDasharray="5 5"
                strokeWidth={1}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="stress"
                stroke="#FF4757"
                strokeWidth={1}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Authentication Metrics */}
      <div className="bg-card rounded-lg border border-subtle p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Session Metrics</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary mb-1">
              {metrics?.totalAttempts}
            </div>
            <div className="text-sm text-text-secondary">Total Attempts</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">
              {metrics?.successfulAuth}
            </div>
            <div className="text-sm text-text-secondary">Successful</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-error mb-1">
              {metrics?.failedAuth}
            </div>
            <div className="text-sm text-text-secondary">Failed</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary mb-1">
              {metrics?.averageConfidence?.toFixed(1)}%
            </div>
            <div className="text-sm text-text-secondary">Avg Confidence</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationScoring;