import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AutomatedInsightsPanel = ({ insights, title }) => {
  const [currentInsight, setCurrentInsight] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (isAutoPlay && insights?.length > 1) {
      const interval = setInterval(() => {
        setCurrentInsight((prev) => (prev + 1) % insights?.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, insights?.length]);

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-accent';
      default: return 'text-success';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      default: return 'CheckCircle';
    }
  };

  const getInsightTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'trend': return 'TrendingUp';
      case 'anomaly': return 'Zap';
      case 'recommendation': return 'Lightbulb';
      case 'alert': return 'Bell';
      default: return 'MessageSquare';
    }
  };

  if (!insights || insights?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-subtle p-6 shadow-primary">
        <div className="text-center text-text-secondary">
          <Icon name="Brain" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
          <p>No insights available at this time.</p>
        </div>
      </div>
    );
  }

  const insight = insights?.[currentInsight];

  return (
    <div className="bg-card rounded-lg border border-subtle shadow-primary">
      <div className="p-6 border-b border-subtle">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              iconName={isAutoPlay ? "Pause" : "Play"}
              iconSize={16}
            />
            <div className="flex items-center space-x-1">
              {insights?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentInsight(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentInsight ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {/* Insight Header */}
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className={`p-2 rounded-lg ${
                insight?.priority === 'critical' ? 'bg-error/20' :
                insight?.priority === 'high' ? 'bg-warning/20' :
                insight?.priority === 'medium'? 'bg-accent/20' : 'bg-success/20'
              }`}>
                <Icon 
                  name={getInsightTypeIcon(insight?.type)} 
                  size={20} 
                  color={`var(--color-${
                    insight?.priority === 'critical' ? 'error' :
                    insight?.priority === 'high' ? 'warning' :
                    insight?.priority === 'medium'? 'accent' : 'success'
                  })`}
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  insight?.priority === 'critical' ? 'bg-error/20 text-error' :
                  insight?.priority === 'high' ? 'bg-warning/20 text-warning' :
                  insight?.priority === 'medium'? 'bg-accent/20 text-accent' : 'bg-success/20 text-success'
                }`}>
                  <Icon 
                    name={getPriorityIcon(insight?.priority)} 
                    size={12} 
                    className="mr-1"
                  />
                  {insight?.priority?.toUpperCase()}
                </span>
                <span className="text-xs text-text-secondary">{insight?.category}</span>
                <span className="text-xs text-text-secondary">•</span>
                <span className="text-xs text-text-secondary">{insight?.timestamp}</span>
              </div>
              <h4 className="text-base font-medium text-text-primary mb-2">
                {insight?.title}
              </h4>
            </div>
          </div>

          {/* Insight Content */}
          <div className="space-y-3">
            <p className="text-sm text-text-secondary leading-relaxed">
              {insight?.description}
            </p>

            {/* Metrics */}
            {insight?.metrics && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-surface rounded-lg">
                {insight?.metrics?.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-lg font-bold ${getPriorityColor(insight?.priority)}`}>
                      {metric?.value}
                    </div>
                    <div className="text-xs text-text-secondary">{metric?.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Recommendations */}
            {insight?.recommendations && insight?.recommendations?.length > 0 && (
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-text-primary">Recommended Actions:</h5>
                <ul className="space-y-1">
                  {insight?.recommendations?.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                      <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-subtle">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="left">
                  View Details
                </Button>
                {insight?.actionable && (
                  <Button variant="default" size="sm" iconName="Play" iconPosition="left">
                    Take Action
                  </Button>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" iconName="BookmarkPlus" />
                <Button variant="ghost" size="sm" iconName="Share" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation */}
      {insights?.length > 1 && (
        <div className="px-6 py-4 border-t border-subtle bg-surface/30">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentInsight((prev) => (prev - 1 + insights?.length) % insights?.length)}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            <span className="text-xs text-text-secondary">
              {currentInsight + 1} of {insights?.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentInsight((prev) => (prev + 1) % insights?.length)}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomatedInsightsPanel;