import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ 
  title, 
  value, 
  unit = '', 
  trend, 
  trendValue, 
  status = 'normal', 
  icon, 
  sparklineData = [],
  onClick 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical': return 'border-error bg-error/10';
      case 'warning': return 'border-warning bg-warning/10';
      case 'success': return 'border-success bg-success/10';
      default: return 'border-subtle bg-surface';
    }
  };

  const getTrendColor = () => {
    if (trend === 'up') return status === 'critical' ? 'text-error' : 'text-success';
    if (trend === 'down') return status === 'critical' ? 'text-success' : 'text-error';
    return 'text-text-secondary';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div 
      className={`p-4 rounded-lg border transition-hover cursor-pointer ${getStatusColor()}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon 
            name={icon} 
            size={20} 
            color={status === 'critical' ? 'var(--color-error)' : 
                   status === 'warning' ? 'var(--color-warning)' : 
                   status === 'success' ? 'var(--color-success)' : 
                   'var(--color-primary)'} 
          />
          <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        </div>
        {status === 'critical' && (
          <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
        )}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-text-primary">{value}</span>
            {unit && <span className="text-sm text-text-secondary">{unit}</span>}
          </div>
          
          {trendValue && (
            <div className={`flex items-center space-x-1 mt-1 ${getTrendColor()}`}>
              <Icon name={getTrendIcon()} size={14} />
              <span className="text-xs font-medium">{trendValue}</span>
            </div>
          )}
        </div>
        
        {sparklineData?.length > 0 && (
          <div className="w-16 h-8">
            <svg width="64" height="32" className="overflow-visible">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                points={sparklineData?.map((point, index) => 
                  `${(index / (sparklineData?.length - 1)) * 60},${32 - (point / Math.max(...sparklineData)) * 28}`
                )?.join(' ')}
                className={getTrendColor()}
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;