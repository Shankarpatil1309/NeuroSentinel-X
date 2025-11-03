import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ 
  userRole = 'analyst', 
  alertLevel = 'normal', 
  systemHealth = 'healthy',
  onNavigate,
  onAlertAcknowledge,
  onEmergencyMode 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeAlerts, setActiveAlerts] = useState(0);
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const navigationItems = [
    {
      label: 'Command Center',
      path: '/security-operations-center-soc-command-dashboard',
      icon: 'Shield',
      tooltip: 'Real-time security operations and incident response',
      shortcut: 'Ctrl+1'
    },
    {
      label: 'EEG Analytics',
      path: '/eeg-biometric-analytics-dashboard',
      icon: 'Brain',
      tooltip: 'Biometric authentication and neural pattern analysis',
      shortcut: 'Ctrl+2'
    },
    {
      label: 'Network Intelligence',
      path: '/network-threat-intelligence-dashboard',
      icon: 'Network',
      tooltip: 'Network threat detection and intelligence analysis',
      shortcut: 'Ctrl+3'
    },
    {
      label: 'Executive Dashboard',
      path: '/executive-security-posture-dashboard',
      icon: 'BarChart3',
      tooltip: 'Strategic security posture and compliance reporting',
      shortcut: 'Ctrl+4'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simulate alert updates
    const alertTimer = setInterval(() => {
      if (alertLevel === 'critical') {
        setActiveAlerts(prev => Math.max(0, prev + Math.floor(Math.random() * 3) - 1));
      } else if (alertLevel === 'warning') {
        setActiveAlerts(prev => Math.max(0, prev + Math.floor(Math.random() * 2) - 1));
      }
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(alertTimer);
    };
  }, [alertLevel]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey) {
        const shortcutMap = {
          '1': '/security-operations-center-soc-command-dashboard',
          '2': '/eeg-biometric-analytics-dashboard',
          '3': '/network-threat-intelligence-dashboard',
          '4': '/executive-security-posture-dashboard'
        };
        
        if (shortcutMap?.[e?.key]) {
          e?.preventDefault();
          navigate(shortcutMap?.[e?.key]);
          onNavigate?.(shortcutMap?.[e?.key]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, onNavigate]);

  const handleNavigation = (path) => {
    navigate(path);
    onNavigate?.(path);
  };

  const handleAlertClick = () => {
    onAlertAcknowledge?.(activeAlerts);
    setActiveAlerts(0);
  };

  const handleEmergencyToggle = () => {
    const newEmergencyState = !isEmergencyMode;
    setIsEmergencyMode(newEmergencyState);
    onEmergencyMode?.(newEmergencyState);
  };

  const getSystemHealthColor = () => {
    switch (systemHealth) {
      case 'critical': return 'text-error';
      case 'warning': return 'text-warning';
      case 'degraded': return 'text-accent';
      default: return 'text-success';
    }
  };

  const getAlertSeverityColor = () => {
    switch (alertLevel) {
      case 'critical': return 'text-error animate-pulse-alert';
      case 'warning': return 'text-warning';
      default: return 'text-text-secondary';
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-1000 transition-security ${
      isEmergencyMode ? 'bg-error/20 border-b border-error' : 'bg-background/95 backdrop-blur-sm border-b border-subtle'
    }`}>
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Icon 
                name="Shield" 
                size={32} 
                color="var(--color-primary)" 
                className="drop-shadow-sm"
              />
              {isEmergencyMode && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse-alert" />
              )}
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-semibold text-text-primary tracking-tight">
                NeuroSentinel
              </h1>
              <span className="text-xs text-text-secondary font-medium">
                Analytics
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center space-x-1" role="navigation" aria-label="Main navigation">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Button
                key={item?.path}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigation(item?.path)}
                className={`relative transition-hover ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-primary' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
                title={`${item?.tooltip} (${item?.shortcut})`}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
              >
                {item?.label}
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </Button>
            );
          })}
        </nav>

        {/* Status Indicators & Controls */}
        <div className="flex items-center space-x-4">
          {/* System Time */}
          <div className="hidden lg:flex flex-col items-end text-xs font-mono">
            <span className="text-text-primary">
              {currentTime?.toLocaleTimeString('en-US', { hour12: false })}
            </span>
            <span className="text-text-secondary">
              {currentTime?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>

          {/* System Health Monitor */}
          <div className="flex items-center space-x-2 px-3 py-1 rounded-md bg-surface/50 border border-subtle">
            <Icon 
              name="Activity" 
              size={14} 
              color={`var(--color-${systemHealth === 'healthy' ? 'success' : systemHealth === 'warning' ? 'warning' : 'error'})`}
            />
            <span className={`text-xs font-medium ${getSystemHealthColor()}`}>
              {systemHealth?.toUpperCase()}
            </span>
          </div>

          {/* Alert Status Indicator */}
          {(activeAlerts > 0 || alertLevel !== 'normal') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAlertClick}
              className={`relative ${getAlertSeverityColor()}`}
              iconName="AlertTriangle"
              iconPosition="left"
              iconSize={16}
            >
              <span className="font-medium">{activeAlerts}</span>
              {alertLevel === 'critical' && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full animate-pulse-alert" />
              )}
            </Button>
          )}

          {/* Emergency Mode Toggle */}
          <Button
            variant={isEmergencyMode ? "destructive" : "outline"}
            size="sm"
            onClick={handleEmergencyToggle}
            className="font-medium"
            iconName={isEmergencyMode ? "ShieldOff" : "Shield"}
            iconPosition="left"
            iconSize={16}
          >
            {isEmergencyMode ? 'EXIT' : 'EMERGENCY'}
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              iconName="Menu"
              iconSize={20}
              className="text-text-secondary hover:text-text-primary"
            >
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-subtle bg-surface/95 backdrop-blur-sm">
        <nav className="flex overflow-x-auto py-2 px-4 space-x-2" role="navigation" aria-label="Mobile navigation">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Button
                key={item?.path}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigation(item?.path)}
                className={`flex-shrink-0 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={14}
              >
                {item?.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;