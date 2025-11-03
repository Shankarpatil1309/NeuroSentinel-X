import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AdvancedFilters = ({ onFiltersChange, onExport }) => {
  const [filters, setFilters] = useState({
    timeRange: '24h',
    severity: 'all',
    attackType: 'all',
    sourceIP: '',
    destinationIP: '',
    port: '',
    geoLocation: 'all',
    signature: '',
    blocked: 'all',
    confidence: { min: 0, max: 100 }
  });

  const [isExpanded, setIsExpanded] = useState(false);
  const [savedFilters, setSavedFilters] = useState([]);
  const [filterName, setFilterName] = useState('');

  // Filter options
  const timeRangeOptions = [
    { value: '1h', label: 'Last Hour' },
    { value: '6h', label: 'Last 6 Hours' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const severityOptions = [
    { value: 'all', label: 'All Severities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const attackTypeOptions = [
    { value: 'all', label: 'All Attack Types' },
    { value: 'SQL Injection', label: 'SQL Injection' },
    { value: 'Port Scan', label: 'Port Scan' },
    { value: 'Brute Force', label: 'Brute Force' },
    { value: 'Malware', label: 'Malware Detection' },
    { value: 'DDoS', label: 'DDoS Attack' },
    { value: 'XSS', label: 'Cross-Site Scripting' },
    { value: 'CSRF', label: 'Cross-Site Request Forgery' }
  ];

  const geoLocationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'internal', label: 'Internal Network' },
    { value: 'china', label: 'China' },
    { value: 'russia', label: 'Russia' },
    { value: 'usa', label: 'United States' },
    { value: 'unknown', label: 'Unknown/Private' }
  ];

  const blockedOptions = [
    { value: 'all', label: 'All Traffic' },
    { value: 'blocked', label: 'Blocked Only' },
    { value: 'allowed', label: 'Allowed Only' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleConfidenceChange = (type, value) => {
    const newConfidence = { ...filters?.confidence, [type]: parseInt(value) || 0 };
    const newFilters = { ...filters, confidence: newConfidence };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      timeRange: '24h',
      severity: 'all',
      attackType: 'all',
      sourceIP: '',
      destinationIP: '',
      port: '',
      geoLocation: 'all',
      signature: '',
      blocked: 'all',
      confidence: { min: 0, max: 100 }
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  const saveCurrentFilter = () => {
    if (!filterName?.trim()) return;
    
    const newSavedFilter = {
      id: Date.now(),
      name: filterName,
      filters: { ...filters }
    };
    
    setSavedFilters(prev => [...prev, newSavedFilter]);
    setFilterName('');
  };

  const loadSavedFilter = (savedFilter) => {
    setFilters(savedFilter?.filters);
    onFiltersChange?.(savedFilter?.filters);
  };

  const deleteSavedFilter = (filterId) => {
    setSavedFilters(prev => prev?.filter(f => f?.id !== filterId));
  };

  const exportFilters = () => {
    const exportData = {
      currentFilters: filters,
      savedFilters: savedFilters,
      exportedAt: new Date()?.toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `threat-filters-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  useEffect(() => {
    // Load saved filters from localStorage
    const saved = localStorage.getItem('threatFilters');
    if (saved) {
      try {
        setSavedFilters(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved filters:', e);
      }
    }
  }, []);

  useEffect(() => {
    // Save filters to localStorage
    localStorage.setItem('threatFilters', JSON.stringify(savedFilters));
  }, [savedFilters]);

  return (
    <div className="bg-card rounded-lg border border-subtle p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-text-primary">Advanced Filters</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconSize={16}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            iconName="RotateCcw"
            iconSize={16}
          >
            Reset
          </Button>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
        <Select
          label="Time Range"
          options={timeRangeOptions}
          value={filters?.timeRange}
          onChange={(value) => handleFilterChange('timeRange', value)}
        />
        
        <Select
          label="Severity"
          options={severityOptions}
          value={filters?.severity}
          onChange={(value) => handleFilterChange('severity', value)}
        />
        
        <Select
          label="Attack Type"
          options={attackTypeOptions}
          value={filters?.attackType}
          onChange={(value) => handleFilterChange('attackType', value)}
          searchable
        />
        
        <Select
          label="Location"
          options={geoLocationOptions}
          value={filters?.geoLocation}
          onChange={(value) => handleFilterChange('geoLocation', value)}
        />
        
        <Select
          label="Status"
          options={blockedOptions}
          value={filters?.blocked}
          onChange={(value) => handleFilterChange('blocked', value)}
        />
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="space-y-4 border-t border-subtle pt-4">
          {/* IP and Port Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Source IP"
              type="text"
              placeholder="192.168.1.0/24 or 10.0.0.1"
              value={filters?.sourceIP}
              onChange={(e) => handleFilterChange('sourceIP', e?.target?.value)}
            />
            
            <Input
              label="Destination IP"
              type="text"
              placeholder="10.0.0.0/8 or specific IP"
              value={filters?.destinationIP}
              onChange={(e) => handleFilterChange('destinationIP', e?.target?.value)}
            />
            
            <Input
              label="Port"
              type="text"
              placeholder="80, 443, 22-25"
              value={filters?.port}
              onChange={(e) => handleFilterChange('port', e?.target?.value)}
            />
          </div>

          {/* Signature Filter */}
          <Input
            label="Signature Pattern"
            type="text"
            placeholder="Search in attack signatures..."
            value={filters?.signature}
            onChange={(e) => handleFilterChange('signature', e?.target?.value)}
          />

          {/* Confidence Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Min Confidence %"
              type="number"
              min="0"
              max="100"
              value={filters?.confidence?.min}
              onChange={(e) => handleConfidenceChange('min', e?.target?.value)}
            />
            
            <Input
              label="Max Confidence %"
              type="number"
              min="0"
              max="100"
              value={filters?.confidence?.max}
              onChange={(e) => handleConfidenceChange('max', e?.target?.value)}
            />
          </div>

          {/* Save Filter Section */}
          <div className="border-t border-subtle pt-4">
            <div className="flex items-center space-x-2 mb-3">
              <Input
                type="text"
                placeholder="Filter name..."
                value={filterName}
                onChange={(e) => setFilterName(e?.target?.value)}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={saveCurrentFilter}
                disabled={!filterName?.trim()}
                iconName="Save"
                iconSize={16}
              >
                Save Filter
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={exportFilters}
                iconName="Download"
                iconSize={16}
              />
            </div>

            {/* Saved Filters */}
            {savedFilters?.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-2">Saved Filters</h4>
                <div className="flex flex-wrap gap-2">
                  {savedFilters?.map((savedFilter) => (
                    <div
                      key={savedFilter?.id}
                      className="flex items-center space-x-2 px-3 py-1 bg-surface rounded-lg border border-subtle"
                    >
                      <button
                        onClick={() => loadSavedFilter(savedFilter)}
                        className="text-sm text-text-primary hover:text-primary transition-colors"
                      >
                        {savedFilter?.name}
                      </button>
                      <button
                        onClick={() => deleteSavedFilter(savedFilter?.id)}
                        className="text-text-secondary hover:text-error transition-colors"
                      >
                        <Icon name="X" size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      <div className="mt-4 pt-4 border-t border-subtle">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters)?.map(([key, value]) => {
              if (key === 'confidence') {
                if (value?.min > 0 || value?.max < 100) {
                  return (
                    <span key={key} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">Confidence: {value?.min}%-{value?.max}%
                                          </span>
                  );
                }
                return null;
              }
              
              if (value && value !== 'all' && value !== '') {
                return (
                  <span key={key} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
                    {key}: {value}
                  </span>
                );
              }
              return null;
            })}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExport?.(filters)}
            iconName="Download"
            iconSize={16}
          >
            Export Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilters;