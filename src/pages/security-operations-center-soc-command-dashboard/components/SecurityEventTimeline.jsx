import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityEventTimeline = ({ events = [], onEventClick, autoRefresh = true }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filteredEvents, setFilteredEvents] = useState(events);
  const [severityFilter, setSeverityFilter] = useState('all');

  useEffect(() => {
    if (severityFilter === 'all') {
      setFilteredEvents(events);
    } else {
      setFilteredEvents(events?.filter(event => event?.severity === severityFilter));
    }
  }, [events, severityFilter]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error text-white border-error';
      case 'high': return 'bg-warning text-warning-foreground border-warning';
      case 'medium': return 'bg-accent text-accent-foreground border-accent';
      case 'low': return 'bg-success text-success-foreground border-success';
      default: return 'bg-surface text-text-primary border-subtle';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'intrusion': return 'Shield';
      case 'authentication': return 'Key';
      case 'firewall': return 'Zap';
      case 'malware': return 'Bug';
      case 'ddos': return 'Wifi';
      default: return 'Activity';
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    onEventClick?.(event);
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="bg-surface rounded-lg border border-subtle">
      <div className="p-4 border-b border-subtle">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">Security Event Timeline</h3>
          <div className="flex items-center space-x-2">
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e?.target?.value)}
              className="px-3 py-1 bg-input border border-subtle rounded text-sm text-text-primary"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            {autoRefresh && (
              <div className="flex items-center space-x-1 text-success">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-xs font-medium">Live</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {filteredEvents?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Shield" size={48} color="var(--color-text-secondary)" className="mx-auto mb-4" />
            <p className="text-text-secondary">No security events found</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filteredEvents?.map((event) => (
              <div
                key={event?.id}
                className={`p-3 rounded-lg border cursor-pointer transition-hover ${
                  selectedEvent?.id === event?.id ? 'ring-2 ring-primary' : ''
                } hover:bg-surface/50`}
                onClick={() => handleEventClick(event)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${getSeverityColor(event?.severity)}`}>
                    <Icon name={getEventTypeIcon(event?.type)} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-text-primary truncate">
                        {event?.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(event?.severity)}`}>
                          {event?.severity?.toUpperCase()}
                        </span>
                        <span className="text-xs text-text-secondary font-mono">
                          {formatTimestamp(event?.timestamp)}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                      {event?.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-4 text-xs text-text-secondary">
                        <span>Source: {event?.source}</span>
                        <span>Target: {event?.target}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Icon name={getSeverityIcon(event?.severity)} size={14} />
                        <span className="text-xs font-medium">{event?.count || 1}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityEventTimeline;