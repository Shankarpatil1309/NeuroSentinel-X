import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityScoreCard = ({ 
  title, 
  score, 
  previousScore, 
  maxScore = 100, 
  icon, 
  trend, 
  benchmark,
  description 
}) => {
  const percentage = (score / maxScore) * 100;
  const trendValue = score - previousScore;
  const isPositiveTrend = trendValue >= 0;
  
  const getScoreColor = () => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getTrendColor = () => {
    return isPositiveTrend ? 'text-success' : 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-subtle p-6 shadow-primary transition-hover hover:shadow-modal">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name={icon} size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
            <p className="text-xs text-text-secondary mt-1">{description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Icon 
            name={isPositiveTrend ? "TrendingUp" : "TrendingDown"} 
            size={16} 
            color={isPositiveTrend ? "var(--color-success)" : "var(--color-error)"} 
          />
          <span className={`text-xs font-medium ${getTrendColor()}`}>
            {isPositiveTrend ? '+' : ''}{trendValue?.toFixed(1)}
          </span>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-baseline space-x-2">
          <span className={`text-3xl font-bold ${getScoreColor()}`}>
            {score?.toFixed(1)}
          </span>
          <span className="text-sm text-text-secondary">/ {maxScore}</span>
        </div>

        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${
              percentage >= 90 ? 'bg-success' : 
              percentage >= 70 ? 'bg-warning' : 'bg-error'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        {benchmark && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-secondary">Industry Benchmark</span>
            <span className={`font-medium ${score >= benchmark ? 'text-success' : 'text-warning'}`}>
              {benchmark?.toFixed(1)} {score >= benchmark ? '✓' : '⚠'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityScoreCard;