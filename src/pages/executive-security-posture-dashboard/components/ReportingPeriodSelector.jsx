import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReportingPeriodSelector = ({ 
  selectedPeriod, 
  onPeriodChange, 
  customDateRange,
  onCustomDateChange 
}) => {
  const predefinedPeriods = [
    { id: 'today', label: 'Today', icon: 'Calendar' },
    { id: 'week', label: 'This Week', icon: 'Calendar' },
    { id: 'month', label: 'This Month', icon: 'Calendar' },
    { id: 'quarter', label: 'This Quarter', icon: 'Calendar' },
    { id: 'year', label: 'This Year', icon: 'Calendar' },
    { id: 'custom', label: 'Custom Range', icon: 'CalendarRange' }
  ];

  const fiscalQuarters = [
    { id: 'q1', label: 'Q1 2024', period: 'Jan - Mar 2024' },
    { id: 'q2', label: 'Q2 2024', period: 'Apr - Jun 2024' },
    { id: 'q3', label: 'Q3 2024', period: 'Jul - Sep 2024' },
    { id: 'q4', label: 'Q4 2024', period: 'Oct - Dec 2024' }
  ];

  const getCurrentPeriodLabel = () => {
    const period = predefinedPeriods?.find(p => p?.id === selectedPeriod);
    if (period) return period?.label;
    
    if (selectedPeriod?.startsWith('q')) {
      const quarter = fiscalQuarters?.find(q => q?.id === selectedPeriod);
      return quarter ? quarter?.label : 'Custom Period';
    }
    
    return 'Custom Period';
  };

  const formatDateForInput = (date) => {
    if (!date) return '';
    return new Date(date)?.toISOString()?.split('T')?.[0];
  };

  return (
    <div className="bg-card rounded-lg border border-subtle p-4 shadow-primary">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-primary">Reporting Period</h3>
        <div className="flex items-center space-x-1 text-xs text-text-secondary">
          <Icon name="Clock" size={12} />
          <span>Auto-refresh: 1h</span>
        </div>
      </div>
      {/* Quick Period Selection */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
        {predefinedPeriods?.map((period) => (
          <Button
            key={period?.id}
            variant={selectedPeriod === period?.id ? "default" : "outline"}
            size="sm"
            onClick={() => onPeriodChange(period?.id)}
            iconName={period?.icon}
            iconPosition="left"
            iconSize={14}
            className="justify-start text-xs"
          >
            {period?.label}
          </Button>
        ))}
      </div>
      {/* Fiscal Quarter Presets */}
      <div className="mb-4">
        <h4 className="text-xs font-medium text-text-secondary mb-2">Fiscal Quarters</h4>
        <div className="grid grid-cols-2 gap-2">
          {fiscalQuarters?.map((quarter) => (
            <button
              key={quarter?.id}
              onClick={() => onPeriodChange(quarter?.id)}
              className={`flex flex-col items-start p-2 rounded border text-left transition-all hover:scale-105 ${
                selectedPeriod === quarter?.id
                  ? 'border-primary bg-primary/10 text-primary' :'border-subtle bg-surface hover:bg-surface/80 text-text-secondary hover:text-text-primary'
              }`}
            >
              <span className="text-xs font-medium">{quarter?.label}</span>
              <span className="text-xs opacity-75">{quarter?.period}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Custom Date Range */}
      {selectedPeriod === 'custom' && (
        <div className="space-y-3 p-3 bg-surface rounded-lg border border-subtle">
          <h4 className="text-xs font-medium text-text-primary">Custom Date Range</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Start Date</label>
              <input
                type="date"
                value={formatDateForInput(customDateRange?.start)}
                onChange={(e) => onCustomDateChange({ 
                  ...customDateRange, 
                  start: e?.target?.value 
                })}
                className="w-full px-2 py-1 text-xs bg-background border border-subtle rounded text-text-primary focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">End Date</label>
              <input
                type="date"
                value={formatDateForInput(customDateRange?.end)}
                onChange={(e) => onCustomDateChange({ 
                  ...customDateRange, 
                  end: e?.target?.value 
                })}
                className="w-full px-2 py-1 text-xs bg-background border border-subtle rounded text-text-primary focus:border-primary focus:outline-none"
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">
              {customDateRange?.start && customDateRange?.end && (
                `${Math.ceil((new Date(customDateRange.end) - new Date(customDateRange.start)) / (1000 * 60 * 60 * 24))} days selected`
              )}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const today = new Date();
                const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                onCustomDateChange({
                  start: thirtyDaysAgo?.toISOString()?.split('T')?.[0],
                  end: today?.toISOString()?.split('T')?.[0]
                });
              }}
              className="text-xs"
            >
              Last 30 Days
            </Button>
          </div>
        </div>
      )}
      {/* Current Selection Summary */}
      <div className="mt-4 pt-4 border-t border-subtle">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={14} color="var(--color-primary)" />
            <span className="text-sm font-medium text-text-primary">
              {getCurrentPeriodLabel()}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconSize={14}
            className="text-xs"
          >
            Refresh
          </Button>
        </div>
        <p className="text-xs text-text-secondary mt-1">
          Data will be filtered based on the selected time period
        </p>
      </div>
    </div>
  );
};

export default ReportingPeriodSelector;