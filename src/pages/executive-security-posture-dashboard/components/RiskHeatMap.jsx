import React from 'react';
import Icon from '../../../components/AppIcon';

const RiskHeatMap = ({ riskData, title }) => {
  const getRiskColor = (impact, likelihood) => {
    const riskScore = impact * likelihood;
    if (riskScore >= 20) return 'bg-error text-white';
    if (riskScore >= 12) return 'bg-warning text-background';
    if (riskScore >= 6) return 'bg-accent text-background';
    return 'bg-success text-white';
  };

  const getRiskLevel = (impact, likelihood) => {
    const riskScore = impact * likelihood;
    if (riskScore >= 20) return 'Critical';
    if (riskScore >= 12) return 'High';
    if (riskScore >= 6) return 'Medium';
    return 'Low';
  };

  const impactLevels = [5, 4, 3, 2, 1];
  const likelihoodLevels = [1, 2, 3, 4, 5];

  return (
    <div className="bg-card rounded-lg border border-subtle p-6 shadow-primary">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <Icon name="Target" size={20} color="var(--color-text-secondary)" />
      </div>
      <div className="space-y-4">
        {/* Risk Matrix */}
        <div className="grid grid-cols-6 gap-1">
          {/* Header */}
          <div className="text-xs font-medium text-text-secondary p-2"></div>
          {likelihoodLevels?.map(level => (
            <div key={level} className="text-xs font-medium text-text-secondary text-center p-2">
              {level}
            </div>
          ))}
          
          {/* Matrix Rows */}
          {impactLevels?.map(impact => (
            <React.Fragment key={impact}>
              <div className="text-xs font-medium text-text-secondary p-2 flex items-center">
                {impact}
              </div>
              {likelihoodLevels?.map(likelihood => {
                const cellRisks = riskData?.filter(risk => 
                  Math.round(risk?.impact) === impact && Math.round(risk?.likelihood) === likelihood
                );
                return (
                  <div
                    key={`${impact}-${likelihood}`}
                    className={`aspect-square rounded p-1 text-xs font-medium flex items-center justify-center cursor-pointer transition-all hover:scale-105 ${getRiskColor(impact, likelihood)}`}
                    title={`Impact: ${impact}, Likelihood: ${likelihood}, Risks: ${cellRisks?.length}`}
                  >
                    {cellRisks?.length > 0 ? cellRisks?.length : ''}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex flex-col space-y-1">
            <span className="text-text-secondary font-medium">Impact →</span>
            <span className="text-text-secondary">1=Low, 5=High</span>
          </div>
          <div className="flex flex-col space-y-1 text-right">
            <span className="text-text-secondary font-medium">← Likelihood</span>
            <span className="text-text-secondary">1=Low, 5=High</span>
          </div>
        </div>

        {/* Risk Categories */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { level: 'Critical', color: 'bg-error', count: riskData?.filter(r => getRiskLevel(r?.impact, r?.likelihood) === 'Critical')?.length },
            { level: 'High', color: 'bg-warning', count: riskData?.filter(r => getRiskLevel(r?.impact, r?.likelihood) === 'High')?.length },
            { level: 'Medium', color: 'bg-accent', count: riskData?.filter(r => getRiskLevel(r?.impact, r?.likelihood) === 'Medium')?.length },
            { level: 'Low', color: 'bg-success', count: riskData?.filter(r => getRiskLevel(r?.impact, r?.likelihood) === 'Low')?.length }
          ]?.map(category => (
            <div key={category?.level} className="flex items-center space-x-2 p-2 bg-surface rounded">
              <div className={`w-3 h-3 rounded-full ${category?.color}`} />
              <span className="text-xs text-text-secondary">{category?.level}</span>
              <span className="text-xs font-medium text-text-primary ml-auto">{category?.count}</span>
            </div>
          ))}
        </div>

        {/* Top Risks */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-text-primary">Top Risk Areas</h4>
          {riskData?.sort((a, b) => (b?.impact * b?.likelihood) - (a?.impact * a?.likelihood))?.slice(0, 3)?.map((risk, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-surface rounded">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${getRiskColor(risk?.impact, risk?.likelihood)}`} />
                  <span className="text-xs text-text-primary">{risk?.category}</span>
                </div>
                <span className="text-xs font-medium text-text-secondary">
                  {getRiskLevel(risk?.impact, risk?.likelihood)}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default RiskHeatMap;