import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComplianceFrameworkToggle = ({ 
  selectedFrameworks, 
  onFrameworkChange, 
  availableFrameworks 
}) => {
  const handleToggle = (frameworkId) => {
    const isSelected = selectedFrameworks?.includes(frameworkId);
    if (isSelected) {
      onFrameworkChange(selectedFrameworks?.filter(id => id !== frameworkId));
    } else {
      onFrameworkChange([...selectedFrameworks, frameworkId]);
    }
  };

  const getFrameworkIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'soc2': return 'Shield';
      case 'iso27001': return 'Award';
      case 'nist': return 'Lock';
      case 'gdpr': return 'Globe';
      case 'hipaa': return 'Heart';
      case 'pci': return 'CreditCard';
      default: return 'CheckSquare';
    }
  };

  const getFrameworkColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'soc2': return 'var(--color-primary)';
      case 'iso27001': return 'var(--color-success)';
      case 'nist': return 'var(--color-warning)';
      case 'gdpr': return 'var(--color-accent)';
      case 'hipaa': return 'var(--color-error)';
      case 'pci': return 'var(--color-text-primary)';
      default: return 'var(--color-text-secondary)';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-subtle p-4 shadow-primary">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-primary">Compliance Frameworks</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onFrameworkChange([])}
          className="text-xs"
        >
          Clear All
        </Button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {availableFrameworks?.map((framework) => {
          const isSelected = selectedFrameworks?.includes(framework?.id);
          return (
            <button
              key={framework?.id}
              onClick={() => handleToggle(framework?.id)}
              className={`flex items-center space-x-2 p-3 rounded-lg border transition-all hover:scale-105 ${
                isSelected 
                  ? 'border-primary bg-primary/10 text-primary' :'border-subtle bg-surface hover:bg-surface/80 text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon 
                name={getFrameworkIcon(framework?.type)} 
                size={16} 
                color={isSelected ? 'var(--color-primary)' : getFrameworkColor(framework?.type)}
              />
              <div className="flex flex-col items-start min-w-0">
                <span className="text-xs font-medium truncate">{framework?.name}</span>
                <span className="text-xs opacity-75">{framework?.version}</span>
              </div>
              {isSelected && (
                <Icon name="Check" size={14} color="var(--color-primary)" />
              )}
            </button>
          );
        })}
      </div>
      {selectedFrameworks?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-subtle">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-secondary">
              {selectedFrameworks?.length} framework{selectedFrameworks?.length !== 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-1">
              <Icon name="Info" size={12} color="var(--color-text-secondary)" />
              <span className="text-text-secondary">Metrics will update automatically</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplianceFrameworkToggle;