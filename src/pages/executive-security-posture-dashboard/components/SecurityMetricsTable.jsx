import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SecurityMetricsTable = ({ data, title }) => {
  const [sortField, setSortField] = useState('department');
  const [sortDirection, setSortDirection] = useState('asc');
  const [expandedRows, setExpandedRows] = useState(new Set());

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const toggleRowExpansion = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const sortedData = [...data]?.sort((a, b) => {
    const aValue = a?.[sortField];
    const bValue = b?.[sortField];
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'string') {
      return aValue?.localeCompare(bValue) * multiplier;
    }
    return (aValue - bValue) * multiplier;
  });

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'compliant': return 'text-success';
      case 'partial': return 'text-warning';
      case 'non-compliant': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) {
      return <Icon name="ArrowUpDown" size={14} color="var(--color-text-secondary)" />;
    }
    return (
      <Icon 
        name={sortDirection === 'asc' ? "ArrowUp" : "ArrowDown"} 
        size={14} 
        color="var(--color-primary)" 
      />
    );
  };

  return (
    <div className="bg-card rounded-lg border border-subtle shadow-primary">
      <div className="p-6 border-b border-subtle">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
              Export
            </Button>
            <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
              Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-surface">
            <tr>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                <button 
                  onClick={() => handleSort('department')}
                  className="flex items-center space-x-1 hover:text-text-primary transition-colors"
                >
                  <span>Department</span>
                  <SortIcon field="department" />
                </button>
              </th>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                <button 
                  onClick={() => handleSort('securityScore')}
                  className="flex items-center space-x-1 hover:text-text-primary transition-colors"
                >
                  <span>Security Score</span>
                  <SortIcon field="securityScore" />
                </button>
              </th>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                <button 
                  onClick={() => handleSort('compliance')}
                  className="flex items-center space-x-1 hover:text-text-primary transition-colors"
                >
                  <span>Compliance</span>
                  <SortIcon field="compliance" />
                </button>
              </th>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                <button 
                  onClick={() => handleSort('incidents')}
                  className="flex items-center space-x-1 hover:text-text-primary transition-colors"
                >
                  <span>Incidents</span>
                  <SortIcon field="incidents" />
                </button>
              </th>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                <button 
                  onClick={() => handleSort('responseTime')}
                  className="flex items-center space-x-1 hover:text-text-primary transition-colors"
                >
                  <span>Avg Response</span>
                  <SortIcon field="responseTime" />
                </button>
              </th>
              <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                Status
              </th>
              <th className="text-center p-4 text-xs font-medium text-text-secondary uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle">
            {sortedData?.map((row) => (
              <React.Fragment key={row?.id}>
                <tr className="hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleRowExpansion(row?.id)}
                        className="text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <Icon 
                          name={expandedRows?.has(row?.id) ? "ChevronDown" : "ChevronRight"} 
                          size={16} 
                        />
                      </button>
                      <div>
                        <div className="text-sm font-medium text-text-primary">{row?.department}</div>
                        <div className="text-xs text-text-secondary">{row?.employees} employees</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${getScoreColor(row?.securityScore)}`}>
                        {row?.securityScore?.toFixed(1)}
                      </span>
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            row?.securityScore >= 90 ? 'bg-success' : 
                            row?.securityScore >= 70 ? 'bg-warning' : 'bg-error'
                          }`}
                          style={{ width: `${row?.securityScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm font-medium ${getScoreColor(row?.compliance)}`}>
                      {row?.compliance?.toFixed(1)}%
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-text-primary">{row?.incidents}</span>
                      {row?.incidentTrend > 0 ? (
                        <Icon name="TrendingUp" size={14} color="var(--color-error)" />
                      ) : (
                        <Icon name="TrendingDown" size={14} color="var(--color-success)" />
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-text-primary">{row?.responseTime}h</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row?.status === 'Compliant' ? 'bg-success/20 text-success' :
                      row?.status === 'Partial'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                    }`}>
                      {row?.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <Button variant="ghost" size="sm" iconName="Eye" />
                      <Button variant="ghost" size="sm" iconName="FileText" />
                    </div>
                  </td>
                </tr>
                
                {expandedRows?.has(row?.id) && (
                  <tr>
                    <td colSpan="7" className="p-4 bg-surface/30">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-text-primary">Recent Incidents</h4>
                          {row?.recentIncidents?.map((incident, index) => (
                            <div key={index} className="flex items-center space-x-2 text-xs">
                              <div className={`w-2 h-2 rounded-full ${
                                incident?.severity === 'high' ? 'bg-error' :
                                incident?.severity === 'medium' ? 'bg-warning' : 'bg-success'
                              }`} />
                              <span className="text-text-secondary">{incident?.type}</span>
                              <span className="text-text-primary ml-auto">{incident?.date}</span>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-text-primary">Compliance Gaps</h4>
                          {row?.complianceGaps?.map((gap, index) => (
                            <div key={index} className="text-xs text-text-secondary">
                              • {gap}
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-text-primary">Recommendations</h4>
                          {row?.recommendations?.map((rec, index) => (
                            <div key={index} className="text-xs text-text-secondary">
                              • {rec}
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SecurityMetricsTable;