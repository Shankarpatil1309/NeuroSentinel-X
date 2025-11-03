import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FirewallAnalytics = ({ timeRange }) => {
  const [analyticsData, setAnalyticsData] = useState({});
  const [selectedMetric, setSelectedMetric] = useState('effectiveness');
  const [isLoading, setIsLoading] = useState(false);

  // Mock firewall analytics data
  const mockAnalyticsData = {
    ruleEffectiveness: [
      { rule: 'Block SSH Brute Force', blocked: 1234, allowed: 45, effectiveness: 96.5 },
      { rule: 'SQL Injection Prevention', blocked: 567, allowed: 12, effectiveness: 97.9 },
      { rule: 'Port Scan Detection', blocked: 2345, allowed: 123, effectiveness: 95.0 },
      { rule: 'Malware C&C Block', blocked: 89, allowed: 2, effectiveness: 97.8 },
      { rule: 'DDoS Protection', blocked: 3456, allowed: 234, effectiveness: 93.7 },
      { rule: 'Geo-blocking', blocked: 1567, allowed: 89, effectiveness: 94.6 }
    ],
    trafficDistribution: [
      { name: 'Blocked', value: 8456, color: '#FF4757' },
      { name: 'Allowed', value: 15234, color: '#2ED573' },
      { name: 'Monitored', value: 3421, color: '#00D4FF' },
      { name: 'Quarantined', value: 567, color: '#FFB800' }
    ],
    performanceMetrics: [
      { time: '00:00', latency: 2.3, throughput: 8.5, cpu: 45 },
      { time: '04:00', latency: 1.8, throughput: 9.2, cpu: 38 },
      { time: '08:00', latency: 3.1, throughput: 7.8, cpu: 62 },
      { time: '12:00', latency: 2.7, throughput: 8.9, cpu: 55 },
      { time: '16:00', latency: 2.1, throughput: 9.5, cpu: 48 },
      { time: '20:00', latency: 1.9, throughput: 9.1, cpu: 42 }
    ],
    topBlockedSources: [
      { ip: '203.0.113.42', country: 'Russia', attempts: 1234, blocked: 1234 },
      { ip: '198.51.100.23', country: 'China', attempts: 987, blocked: 987 },
      { ip: '192.0.2.15', country: 'Unknown', attempts: 756, blocked: 756 },
      { ip: '172.16.0.100', country: 'Internal', attempts: 543, blocked: 432 },
      { ip: '10.0.0.25', country: 'Internal', attempts: 321, blocked: 298 }
    ]
  };

  const refreshAnalytics = () => {
    setIsLoading(true);
    setTimeout(() => {
      setAnalyticsData(mockAnalyticsData);
      setIsLoading(false);
    }, 1500);
  };

  const renderRuleEffectiveness = () => (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={mockAnalyticsData?.ruleEffectiveness}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="rule" 
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'var(--color-surface)', 
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              color: 'var(--color-text-primary)'
            }}
          />
          <Bar dataKey="blocked" fill="#FF4757" name="Blocked" />
          <Bar dataKey="allowed" fill="#FFB800" name="Allowed" />
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockAnalyticsData?.ruleEffectiveness?.map((rule, index) => (
          <div key={index} className="p-4 bg-surface rounded-lg border border-subtle">
            <h4 className="text-sm font-semibold text-text-primary mb-2 truncate">
              {rule?.rule}
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Effectiveness</span>
                <span className="text-text-primary font-semibold">{rule?.effectiveness}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Blocked</span>
                <span className="text-error font-semibold">{rule?.blocked?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Allowed</span>
                <span className="text-warning font-semibold">{rule?.allowed?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrafficDistribution = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={mockAnalyticsData?.trafficDistribution}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(1)}%`}
            >
              {mockAnalyticsData?.trafficDistribution?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-surface)', 
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                color: 'var(--color-text-primary)'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="space-y-4">
        {mockAnalyticsData?.trafficDistribution?.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg border border-subtle">
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item?.color }}
              />
              <span className="text-text-primary font-medium">{item?.name}</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-text-primary">
                {item?.value?.toLocaleString()}
              </div>
              <div className="text-xs text-text-secondary">
                {((item?.value / mockAnalyticsData?.trafficDistribution?.reduce((sum, i) => sum + i?.value, 0)) * 100)?.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPerformanceMetrics = () => (
    <div className="space-y-6">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={mockAnalyticsData?.performanceMetrics}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="time" 
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
          />
          <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'var(--color-surface)', 
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              color: 'var(--color-text-primary)'
            }}
          />
          <Line type="monotone" dataKey="latency" stroke="#00D4FF" strokeWidth={2} name="Latency (ms)" />
          <Line type="monotone" dataKey="throughput" stroke="#2ED573" strokeWidth={2} name="Throughput (Gbps)" />
          <Line type="monotone" dataKey="cpu" stroke="#FFB800" strokeWidth={2} name="CPU Usage (%)" />
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-surface rounded-lg border border-subtle text-center">
          <Icon name="Zap" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">2.3ms</div>
          <div className="text-sm text-text-secondary">Avg Latency</div>
        </div>
        <div className="p-4 bg-surface rounded-lg border border-subtle text-center">
          <Icon name="Activity" size={24} color="var(--color-success)" className="mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">8.9 Gbps</div>
          <div className="text-sm text-text-secondary">Throughput</div>
        </div>
        <div className="p-4 bg-surface rounded-lg border border-subtle text-center">
          <Icon name="Cpu" size={24} color="var(--color-warning)" className="mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">48%</div>
          <div className="text-sm text-text-secondary">CPU Usage</div>
        </div>
      </div>
    </div>
  );

  const renderTopBlockedSources = () => (
    <div className="space-y-4">
      {mockAnalyticsData?.topBlockedSources?.map((source, index) => (
        <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-lg border border-subtle">
          <div className="flex items-center space-x-4">
            <div className="text-lg font-bold text-text-primary">#{index + 1}</div>
            <div>
              <div className="text-sm font-semibold text-text-primary font-mono">{source?.ip}</div>
              <div className="text-xs text-text-secondary">{source?.country}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-error">
              {source?.blocked?.toLocaleString()} blocked
            </div>
            <div className="text-xs text-text-secondary">
              of {source?.attempts?.toLocaleString()} attempts
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  useEffect(() => {
    setAnalyticsData(mockAnalyticsData);
  }, [timeRange]);

  return (
    <div className="bg-card rounded-lg border border-subtle p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Shield" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-text-primary">Firewall Analytics</h3>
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
            onClick={refreshAnalytics}
            iconName="RefreshCw"
            iconSize={16}
            loading={isLoading}
          />
        </div>
      </div>
      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: 'effectiveness', label: 'Rule Effectiveness', icon: 'BarChart3' },
          { key: 'distribution', label: 'Traffic Distribution', icon: 'PieChart' },
          { key: 'performance', label: 'Performance', icon: 'Activity' },
          { key: 'blocked', label: 'Top Blocked', icon: 'Shield' }
        ]?.map((metric) => (
          <Button
            key={metric?.key}
            variant={selectedMetric === metric?.key ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedMetric(metric?.key)}
            iconName={metric?.icon}
            iconSize={16}
          >
            {metric?.label}
          </Button>
        ))}
      </div>
      {/* Analytics Content */}
      <div className="min-h-96">
        {selectedMetric === 'effectiveness' && renderRuleEffectiveness()}
        {selectedMetric === 'distribution' && renderTrafficDistribution()}
        {selectedMetric === 'performance' && renderPerformanceMetrics()}
        {selectedMetric === 'blocked' && renderTopBlockedSources()}
      </div>
    </div>
  );
};

export default FirewallAnalytics;