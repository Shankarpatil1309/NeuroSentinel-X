import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveAlertsFeed = ({ alerts = [], onAlertAction, onAlertDismiss }) => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'border-l-error bg-error/5';
      case 'high': return 'border-l-warning bg-warning/5';
      case 'medium': return 'border-l-accent bg-accent/5';
      case 'low': return 'border-l-success bg-success/5';
      default: return 'border-l-subtle bg-surface';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'investigate': return 'Search';
      case 'block': return 'Shield';
      case 'isolate': return 'Lock';
      case 'escalate': return 'ArrowUp';
      default: return 'Play';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now - alertTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const handleAlertClick = (alert) => {
    setSelectedAlert(selectedAlert?.id === alert?.id ? null : alert);
  };

  const handleAction = (alert, action) => {
    onAlertAction?.(alert, action);
  };

  const handleDismiss = (alert) => {
    onAlertDismiss?.(alert);
  };

  const sortedAlerts = [...alerts]?.sort((a, b) => {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    return priorityOrder?.[b?.priority] - priorityOrder?.[a?.priority];
  });

  return (
    <div className="bg-surface rounded-lg border border-subtle h-full flex flex-col">
      <div className="p-4 border-b border-subtle">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">Active Alerts</h3>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-error/20 text-error rounded text-xs font-medium">
              {alerts?.filter(a => a?.priority === 'critical')?.length} Critical
            </span>
            <span className="text-sm text-text-secondary">{alerts?.length} Total</span>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {sortedAlerts?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="CheckCircle" size={48} color="var(--color-success)" className="mx-auto mb-4" />
            <p className="text-text-secondary">No active alerts</p>
            <p className="text-sm text-text-secondary mt-1">All systems operating normally</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {sortedAlerts?.map((alert) => (
              <div key={alert?.id} className="space-y-2">
                <div
                  className={`p-3 rounded-lg border-l-4 cursor-pointer transition-hover ${getPriorityColor(alert?.priority)} ${
                    selectedAlert?.id === alert?.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleAlertClick(alert)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <Icon 
                        name={getPriorityIcon(alert?.priority)} 
                        size={16} 
                        color={
                          alert?.priority === 'critical' ? 'var(--color-error)' :
                          alert?.priority === 'high' ? 'var(--color-warning)' :
                          alert?.priority === 'medium' ? 'var(--color-accent)' :
                          'var(--color-success)'
                        }
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-text-primary">{alert?.title}</h4>
                        <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                          {alert?.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-text-secondary">
                            {alert?.source}
                          </span>
                          <span className="text-xs text-text-secondary font-mono">
                            {formatTimeAgo(alert?.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={(e) => {
                        e?.stopPropagation();
                        handleDismiss(alert);
                      }}
                      iconName="X"
                      iconSize={14}
                      className="text-text-secondary hover:text-text-primary"
                    />
                  </div>
                </div>

                {selectedAlert?.id === alert?.id && (
                  <div className="ml-4 p-3 bg-background rounded-lg border border-subtle">
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-text-secondary">Severity:</span>
                          <span className="ml-2 font-medium text-text-primary">
                            {alert?.priority?.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <span className="text-text-secondary">Category:</span>
                          <span className="ml-2 font-medium text-text-primary">
                            {alert?.category}
                          </span>
                        </div>
                        <div>
                          <span className="text-text-secondary">Affected Asset:</span>
                          <span className="ml-2 font-medium text-text-primary">
                            {alert?.affectedAsset}
                          </span>
                        </div>
                        <div>
                          <span className="text-text-secondary">Detection Time:</span>
                          <span className="ml-2 font-medium text-text-primary font-mono">
                            {new Date(alert.timestamp)?.toLocaleTimeString('en-US', { hour12: false })}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {alert?.actions?.map((action) => (
                          <Button
                            key={action}
                            variant="outline"
                            size="xs"
                            onClick={() => handleAction(alert, action)}
                            iconName={getActionIcon(action)}
                            iconPosition="left"
                            iconSize={12}
                            className="text-xs"
                          >
                            {action?.charAt(0)?.toUpperCase() + action?.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveAlertsFeed;