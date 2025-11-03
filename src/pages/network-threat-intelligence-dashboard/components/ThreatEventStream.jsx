import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ThreatEventStream = ({ threatFilter, timeRange }) => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const streamRef = useRef(null);

  // Mock threat events data
  const mockEvents = [
    {
      id: 'evt-001',
      timestamp: new Date(Date.now() - 30000),
      severity: 'critical',
      type: 'SQL Injection',
      source: '192.168.1.45',
      destination: '10.0.0.15',
      port: 3306,
      signature: 'ET ATTACK_RESPONSE SQL Injection Attack',
      payload: `POST /login HTTP/1.1\nHost: webapp.local\nContent-Type: application/x-www-form-urlencoded\n\nusername=admin' OR '1'='1' --&password=test`,
      blocked: true,
      geoLocation: 'Unknown',
      confidence: 95
    },
    {
      id: 'evt-002',timestamp: new Date(Date.now() - 45000),severity: 'high',type: 'Port Scan',source: '203.0.113.42',destination: '10.0.0.0/24',port: 'Multiple',signature: 'ET SCAN Potential SSH Scan',payload: `TCP SYN packets to ports 22, 23, 80, 443, 8080\nScan rate: 100 packets/second\nDuration: 30 seconds`,blocked: true,geoLocation: 'Russia',
      confidence: 88
    },
    {
      id: 'evt-003',timestamp: new Date(Date.now() - 60000),severity: 'medium',type: 'Brute Force',source: '198.51.100.23',destination: '10.0.0.5',port: 22,signature: 'ET POLICY SSH Login Brute Force',
      payload: `ssh: Failed password for admin from 198.51.100.23 port 45231 ssh2\nssh: Failed password for root from 198.51.100.23 port 45231 ssh2\nssh: Failed password for user from 198.51.100.23 port 45231 ssh2`,
      blocked: false,
      geoLocation: 'China',
      confidence: 92
    },
    {
      id: 'evt-004',timestamp: new Date(Date.now() - 90000),severity: 'low',type: 'Suspicious Traffic',source: '172.16.0.100',destination: '8.8.8.8',port: 53,signature: 'ET DNS Query for Suspicious Domain',payload: `DNS Query: malware-c2.example.com\nQuery Type: A\nResponse: NXDOMAIN`,blocked: true,geoLocation: 'Internal',
      confidence: 75
    },
    {
      id: 'evt-005',timestamp: new Date(Date.now() - 120000),severity: 'critical',type: 'Malware Detection',source: '10.0.0.25',destination: '185.199.108.153',port: 443,signature: 'ET MALWARE Trojan.Generic.KD.12345',
      payload: `HTTPS connection to known C&C server\nUser-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\nPayload encrypted`,
      blocked: true,
      geoLocation: 'Germany',
      confidence: 98
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-accent';
      case 'low': return 'text-success';
      default: return 'text-text-secondary';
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

  const formatTimestamp = (timestamp) => {
    return timestamp?.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const filteredEvents = events?.filter(event => {
    const matchesSearch = searchTerm === '' || 
      event?.type?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      event?.source?.includes(searchTerm) ||
      event?.destination?.includes(searchTerm) ||
      event?.signature?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesFilter = threatFilter === 'all' || event?.severity === threatFilter;
    
    return matchesSearch && matchesFilter;
  });

  const handleEventClick = (event) => {
    setSelectedEvent(selectedEvent?.id === event?.id ? null : event);
  };

  const refreshEvents = () => {
    setIsLoading(true);
    setTimeout(() => {
      setEvents(mockEvents);
      setIsLoading(false);
    }, 1000);
  };

  const exportEvents = () => {
    const dataStr = JSON.stringify(filteredEvents, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `threat-events-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  useEffect(() => {
    setEvents(mockEvents);
    
    // Simulate real-time event updates
    const interval = setInterval(() => {
      const newEvent = {
        ...mockEvents?.[Math.floor(Math.random() * mockEvents?.length)],
        id: `evt-${Date.now()}`,
        timestamp: new Date()
      };
      
      setEvents(prev => [newEvent, ...prev?.slice(0, 49)]); // Keep last 50 events
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isAutoScroll && streamRef?.current) {
      streamRef.current.scrollTop = 0;
    }
  }, [events, isAutoScroll]);

  return (
    <div className="bg-card rounded-lg border border-subtle p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Activity" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-text-primary">Live Threat Stream</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm text-text-secondary">Live</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAutoScroll(!isAutoScroll)}
            iconName={isAutoScroll ? "Pause" : "Play"}
            iconSize={16}
          >
            {isAutoScroll ? 'Pause' : 'Resume'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={refreshEvents}
            iconName="RefreshCw"
            iconSize={16}
            loading={isLoading}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={exportEvents}
            iconName="Download"
            iconSize={16}
          >
            Export
          </Button>
        </div>
      </div>
      {/* Search and Filters */}
      <div className="mb-4">
        <Input
          type="search"
          placeholder="Search events by type, IP, or signature..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Event Count */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-text-secondary">
          Showing {filteredEvents?.length} of {events?.length} events
        </span>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-error rounded-full" />
            <span className="text-text-secondary">Critical</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-warning rounded-full" />
            <span className="text-text-secondary">High</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-text-secondary">Medium</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="text-text-secondary">Low</span>
          </div>
        </div>
      </div>
      {/* Event Stream */}
      <div 
        ref={streamRef}
        className="flex-1 overflow-y-auto space-y-2 pr-2"
        style={{ maxHeight: '600px' }}
      >
        {filteredEvents?.map((event) => (
          <div key={event?.id} className="space-y-2">
            <div
              className={`p-3 rounded-lg border cursor-pointer transition-hover ${
                selectedEvent?.id === event?.id
                  ? 'border-primary bg-primary/10' :'border-subtle bg-surface/50 hover:bg-surface'
              }`}
              onClick={() => handleEventClick(event)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon 
                    name={getSeverityIcon(event?.severity)} 
                    size={16} 
                    color={`var(--color-${event?.severity === 'critical' ? 'error' : event?.severity === 'high' ? 'warning' : event?.severity === 'medium' ? 'accent' : 'success'})`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-sm font-semibold ${getSeverityColor(event?.severity)}`}>
                        {event?.type}
                      </span>
                      {event?.blocked && (
                        <span className="px-2 py-0.5 text-xs bg-success/20 text-success rounded-full">
                          BLOCKED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-secondary mb-1">
                      {event?.source} → {event?.destination}:{event?.port}
                    </p>
                    <p className="text-xs text-text-primary font-mono truncate">
                      {event?.signature}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary font-mono">
                    {formatTimestamp(event?.timestamp)}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {event?.confidence}% confidence
                  </p>
                </div>
              </div>
            </div>

            {/* Expanded Event Details */}
            {selectedEvent?.id === event?.id && (
              <div className="ml-6 p-4 bg-background rounded-lg border border-subtle">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-xs text-text-secondary">Event ID</span>
                    <p className="text-sm font-mono text-text-primary">{event?.id}</p>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary">Geo Location</span>
                    <p className="text-sm text-text-primary">{event?.geoLocation}</p>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary">Source Port</span>
                    <p className="text-sm font-mono text-text-primary">{event?.port}</p>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary">Status</span>
                    <p className={`text-sm font-medium ${event?.blocked ? 'text-success' : 'text-warning'}`}>
                      {event?.blocked ? 'Blocked' : 'Allowed'}
                    </p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <span className="text-xs text-text-secondary">Payload Preview</span>
                  <pre className="mt-1 p-3 bg-surface rounded-lg text-xs font-mono text-text-primary overflow-x-auto whitespace-pre-wrap">
                    {event?.payload}
                  </pre>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Shield"
                    iconSize={14}
                  >
                    Block Source
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Eye"
                    iconSize={14}
                  >
                    Investigate
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Flag"
                    iconSize={14}
                  >
                    Create Alert
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatEventStream;