import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FrequencyBandAnalysis = ({ 
  selectedBands = ['alpha', 'beta', 'theta', 'delta'],
  onBandToggle,
  isRealTime = true 
}) => {
  const [bandData, setBandData] = useState([]);
  const [analysisMode, setAnalysisMode] = useState('power'); // power, coherence, asymmetry
  const [timeRange, setTimeRange] = useState('1m'); // 1m, 5m, 15m, 1h

  // EEG frequency band definitions
  const frequencyBands = [
    {
      id: 'delta',
      name: 'Delta',
      range: '0.5-4 Hz',
      color: '#5F27CD',
      description: 'Deep sleep, unconscious processes',
      normalRange: [10, 30]
    },
    {
      id: 'theta',
      name: 'Theta',
      range: '4-8 Hz',
      color: '#FF4757',
      description: 'Meditation, creativity, memory',
      normalRange: [15, 35]
    },
    {
      id: 'alpha',
      name: 'Alpha',
      range: '8-12 Hz',
      color: '#00D4FF',
      description: 'Relaxed awareness, calm focus',
      normalRange: [20, 50]
    },
    {
      id: 'beta',
      name: 'Beta',
      range: '12-30 Hz',
      color: '#2ED573',
      description: 'Active thinking, concentration',
      normalRange: [15, 40]
    },
    {
      id: 'gamma',
      name: 'Gamma',
      range: '30-100 Hz',
      color: '#FFB800',
      description: 'High-level cognitive processing',
      normalRange: [5, 15]
    }
  ];

  // Generate realistic frequency band data
  useEffect(() => {
    if (!isRealTime) return;

    const interval = setInterval(() => {
      const newData = frequencyBands?.map(band => {
        const baseValue = band?.normalRange?.[0] + 
          (band?.normalRange?.[1] - band?.normalRange?.[0]) * Math.random();
        const variation = (Math.random() - 0.5) * 10;
        const power = Math.max(0, baseValue + variation);

        // Simulate different analysis modes
        let coherence = 0.6 + Math.random() * 0.3;
        let asymmetry = (Math.random() - 0.5) * 0.4;

        // Add some realistic correlations
        if (band?.id === 'alpha' && power > 35) {
          coherence += 0.1; // Higher alpha often means better coherence
        }
        if (band?.id === 'beta' && power > 35) {
          asymmetry += 0.1; // High beta might show asymmetry
        }

        return {
          id: band?.id,
          name: band?.name,
          range: band?.range,
          color: band?.color,
          power: power,
          coherence: Math.min(1, coherence),
          asymmetry: Math.max(-0.5, Math.min(0.5, asymmetry)),
          normalMin: band?.normalRange?.[0],
          normalMax: band?.normalRange?.[1],
          isNormal: power >= band?.normalRange?.[0] && power <= band?.normalRange?.[1],
          timestamp: Date.now()
        };
      });

      setBandData(newData);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRealTime]);

  const getAnalysisValue = (band) => {
    switch (analysisMode) {
      case 'coherence':
        return band?.coherence * 100;
      case 'asymmetry':
        return (band?.asymmetry + 0.5) * 100; // Normalize to 0-100
      default:
        return band?.power;
    }
  };

  const getAnalysisUnit = () => {
    switch (analysisMode) {
      case 'coherence':
        return '%';
      case 'asymmetry':
        return '%';
      default:
        return 'μV²';
    }
  };

  const getBarColor = (band) => {
    if (analysisMode === 'power') {
      return band?.isNormal ? band?.color : '#FF4757';
    }
    return band?.color;
  };

  const filteredBands = bandData?.filter(band => selectedBands?.includes(band?.id));

  return (
    <div className="bg-card rounded-lg border border-subtle p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-text-primary">Frequency Band Analysis</h3>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${
            isRealTime ? 'bg-success/20 text-success' : 'bg-muted/20 text-text-secondary'
          }`}>
            <Icon name={isRealTime ? "Radio" : "Pause"} size={12} />
            <span>{isRealTime ? 'LIVE' : 'PAUSED'}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Analysis Mode Toggle */}
          <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
            {[
              { id: 'power', label: 'Power', icon: 'BarChart3' },
              { id: 'coherence', label: 'Coherence', icon: 'Waves' },
              { id: 'asymmetry', label: 'Asymmetry', icon: 'TrendingUp' }
            ]?.map(mode => (
              <Button
                key={mode?.id}
                variant={analysisMode === mode?.id ? "default" : "ghost"}
                size="xs"
                onClick={() => setAnalysisMode(mode?.id)}
                iconName={mode?.icon}
                iconPosition="left"
                iconSize={12}
                className="text-xs"
              >
                {mode?.label}
              </Button>
            ))}
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
            {[
              { id: '1m', label: '1M' },
              { id: '5m', label: '5M' },
              { id: '15m', label: '15M' },
              { id: '1h', label: '1H' }
            ]?.map(range => (
              <Button
                key={range?.id}
                variant={timeRange === range?.id ? "default" : "ghost"}
                size="xs"
                onClick={() => setTimeRange(range?.id)}
                className="text-xs"
              >
                {range?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Band Selection Toggles */}
      <div className="flex flex-wrap gap-2 mb-6">
        {frequencyBands?.map(band => (
          <Button
            key={band?.id}
            variant={selectedBands?.includes(band?.id) ? "default" : "outline"}
            size="sm"
            onClick={() => onBandToggle?.(band?.id)}
            className="flex items-center space-x-2"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: band?.color }}
            />
            <span>{band?.name}</span>
            <span className="text-xs opacity-70">({band?.range})</span>
          </Button>
        ))}
      </div>
      {/* Frequency Band Chart */}
      <div className="h-80 w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={filteredBands}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="name"
              stroke="#94A3B8"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={12}
              label={{ 
                value: `${analysisMode?.charAt(0)?.toUpperCase() + analysisMode?.slice(1)} (${getAnalysisUnit()})`, 
                angle: -90, 
                position: 'insideLeft' 
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                color: 'var(--color-text-primary)'
              }}
              formatter={(value, name, props) => [
                `${value?.toFixed(2)} ${getAnalysisUnit()}`,
                `${props?.payload?.name} (${props?.payload?.range})`
              ]}
              labelFormatter={(label) => `${label} Band`}
            />
            <Bar
              dataKey={analysisMode === 'power' ? 'power' : analysisMode === 'coherence' ? 'coherence' : 'asymmetry'}
              radius={[4, 4, 0, 0]}
            >
              {filteredBands?.map((band, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(band)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Band Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBands?.map(band => (
          <div key={band?.id} className="bg-surface/50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: band?.color }}
              />
              <div>
                <h4 className="font-medium text-text-primary">{band?.name}</h4>
                <p className="text-xs text-text-secondary">{band?.range}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Power:</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm text-text-primary">
                    {band?.power?.toFixed(1)} μV²
                  </span>
                  <div className={`w-2 h-2 rounded-full ${
                    band?.isNormal ? 'bg-success' : 'bg-warning'
                  }`} />
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Coherence:</span>
                <span className="font-mono text-sm text-text-primary">
                  {(band?.coherence * 100)?.toFixed(1)}%
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Asymmetry:</span>
                <span className="font-mono text-sm text-text-primary">
                  {(band?.asymmetry * 100)?.toFixed(1)}%
                </span>
              </div>

              <div className="mt-3 pt-2 border-t border-subtle">
                <p className="text-xs text-text-secondary">{band?.description}</p>
                <p className="text-xs text-text-secondary mt-1">
                  Normal: {band?.normalMin}-{band?.normalMax} μV²
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrequencyBandAnalysis;