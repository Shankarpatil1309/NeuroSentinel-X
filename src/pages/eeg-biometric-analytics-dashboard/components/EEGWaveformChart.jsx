import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

import Button from '../../../components/ui/Button';

const EEGWaveformChart = ({ 
  selectedChannels = ['FP1', 'FP2', 'F3', 'F4'], 
  isRecording = true,
  onChannelToggle,
  onZoomChange,
  onBaselineCalibrate 
}) => {
  const [waveformData, setWaveformData] = useState([]);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [timeWindow, setTimeWindow] = useState(10); // seconds
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [signalQuality, setSignalQuality] = useState({});

  // EEG channel configuration
  const eegChannels = [
    { id: 'FP1', name: 'FP1', color: '#00D4FF', position: 'Frontal Left' },
    { id: 'FP2', name: 'FP2', color: '#FFB800', position: 'Frontal Right' },
    { id: 'F3', name: 'F3', color: '#2ED573', position: 'Frontal Left' },
    { id: 'F4', name: 'F4', color: '#FF4757', position: 'Frontal Right' },
    { id: 'C3', name: 'C3', color: '#5F27CD', position: 'Central Left' },
    { id: 'C4', name: 'C4', color: '#FF9FF3', position: 'Central Right' },
    { id: 'P3', name: 'P3', color: '#54A0FF', position: 'Parietal Left' },
    { id: 'P4', name: 'P4', color: '#FFA502', position: 'Parietal Right' }
  ];

  // Generate realistic EEG waveform data
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      const timestamp = Date.now();
      const newDataPoint = {
        time: timestamp,
        timestamp: new Date(timestamp)?.toLocaleTimeString(),
      };

      // Generate realistic EEG signals for each channel
      eegChannels?.forEach(channel => {
        if (selectedChannels?.includes(channel?.id)) {
          // Simulate different frequency components
          const alpha = Math.sin(timestamp * 0.01) * 15; // 8-12 Hz
          const beta = Math.sin(timestamp * 0.02) * 8; // 13-30 Hz
          const theta = Math.sin(timestamp * 0.005) * 20; // 4-8 Hz
          const noise = (Math.random() - 0.5) * 5;
          
          newDataPoint[channel.id] = alpha + beta + theta + noise;
        }
      });

      setWaveformData(prev => {
        const maxPoints = Math.floor(timeWindow * 100); // 100 samples per second
        const updated = [...prev, newDataPoint];
        return updated?.slice(-maxPoints);
      });

      // Update signal quality
      setSignalQuality(prev => {
        const updated = { ...prev };
        selectedChannels?.forEach(channelId => {
          updated[channelId] = Math.random() > 0.8 ? 'poor' : Math.random() > 0.3 ? 'good' : 'excellent';
        });
        return updated;
      });
    }, 10); // 100 Hz sampling rate

    return () => clearInterval(interval);
  }, [isRecording, selectedChannels, timeWindow]);

  const handleZoomIn = () => {
    const newZoom = Math.min(zoomLevel * 2, 8);
    setZoomLevel(newZoom);
    onZoomChange?.(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoomLevel / 2, 0.25);
    setZoomLevel(newZoom);
    onZoomChange?.(newZoom);
  };

  const handleTimeWindowChange = (window) => {
    setTimeWindow(window);
  };

  const handleBaselineCalibration = async () => {
    setIsCalibrating(true);
    // Simulate calibration process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsCalibrating(false);
    onBaselineCalibrate?.();
  };

  const getSignalQualityColor = (quality) => {
    switch (quality) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'poor': return 'text-warning';
      default: return 'text-error';
    }
  };

  const visibleChannels = useMemo(() => 
    eegChannels?.filter(channel => selectedChannels?.includes(channel?.id)),
    [selectedChannels]
  );

  return (
    <div className="bg-card rounded-lg border border-subtle p-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-text-primary">Real-time EEG Waveforms</h3>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${
            isRecording ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-success animate-pulse' : 'bg-error'}`} />
            <span>{isRecording ? 'RECORDING' : 'STOPPED'}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Time Window Controls */}
          <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
            {[5, 10, 30, 60]?.map(window => (
              <Button
                key={window}
                variant={timeWindow === window ? "default" : "ghost"}
                size="xs"
                onClick={() => handleTimeWindowChange(window)}
                className="text-xs"
              >
                {window}s
              </Button>
            ))}
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="xs"
              onClick={handleZoomOut}
              disabled={zoomLevel <= 0.25}
              iconName="ZoomOut"
              iconSize={14}
            />
            <span className="text-xs text-text-secondary font-mono min-w-[3rem] text-center">
              {zoomLevel}x
            </span>
            <Button
              variant="outline"
              size="xs"
              onClick={handleZoomIn}
              disabled={zoomLevel >= 8}
              iconName="ZoomIn"
              iconSize={14}
            />
          </div>

          {/* Calibration Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleBaselineCalibration}
            loading={isCalibrating}
            iconName="Target"
            iconPosition="left"
            iconSize={16}
          >
            {isCalibrating ? 'Calibrating...' : 'Calibrate'}
          </Button>
        </div>
      </div>
      {/* Channel Status Indicators */}
      <div className="flex flex-wrap gap-3 mb-4">
        {eegChannels?.map(channel => (
          <div
            key={channel?.id}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all cursor-pointer ${
              selectedChannels?.includes(channel?.id)
                ? 'border-primary bg-primary/10' :'border-subtle bg-surface/50 hover:border-primary/50'
            }`}
            onClick={() => onChannelToggle?.(channel?.id)}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: channel?.color }}
            />
            <span className="text-sm font-medium text-text-primary">{channel?.name}</span>
            <span className="text-xs text-text-secondary">{channel?.position}</span>
            {selectedChannels?.includes(channel?.id) && (
              <div className={`w-2 h-2 rounded-full ${getSignalQualityColor(signalQuality?.[channel?.id])}`} />
            )}
          </div>
        ))}
      </div>
      {/* Waveform Chart */}
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={waveformData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="timestamp"
              stroke="#94A3B8"
              fontSize={10}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={10}
              domain={[-50 * zoomLevel, 50 * zoomLevel]}
              label={{ value: 'Amplitude (μV)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                color: 'var(--color-text-primary)'
              }}
              formatter={(value, name) => [
                `${value?.toFixed(2)} μV`,
                visibleChannels?.find(ch => ch?.id === name)?.name || name
              ]}
            />
            
            {/* Reference lines for normal ranges */}
            <ReferenceLine y={0} stroke="#94A3B8" strokeDasharray="2 2" />
            <ReferenceLine y={25} stroke="#FFB800" strokeDasharray="1 1" strokeOpacity={0.5} />
            <ReferenceLine y={-25} stroke="#FFB800" strokeDasharray="1 1" strokeOpacity={0.5} />

            {/* EEG Channel Lines */}
            {visibleChannels?.map(channel => (
              <Line
                key={channel?.id}
                type="monotone"
                dataKey={channel?.id}
                stroke={channel?.color}
                strokeWidth={1.5}
                dot={false}
                connectNulls={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Signal Statistics */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {visibleChannels?.map(channel => {
          const latestValue = waveformData?.[waveformData?.length - 1]?.[channel?.id] || 0;
          const avgValue = waveformData?.length > 0 
            ? waveformData?.reduce((sum, point) => sum + (point?.[channel?.id] || 0), 0) / waveformData?.length
            : 0;

          return (
            <div key={channel?.id} className="bg-surface/50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: channel?.color }}
                />
                <span className="text-sm font-medium text-text-primary">{channel?.name}</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Current:</span>
                  <span className="font-mono text-text-primary">{latestValue?.toFixed(1)} μV</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Average:</span>
                  <span className="font-mono text-text-primary">{avgValue?.toFixed(1)} μV</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Quality:</span>
                  <span className={`font-medium ${getSignalQualityColor(signalQuality?.[channel?.id])}`}>
                    {signalQuality?.[channel?.id]?.toUpperCase() || 'UNKNOWN'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EEGWaveformChart;