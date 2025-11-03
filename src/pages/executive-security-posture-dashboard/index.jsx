import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import SecurityScoreCard from './components/SecurityScoreCard';
import SecurityTrendChart from './components/SecurityTrendChart';
import RiskHeatMap from './components/RiskHeatMap';
import SecurityMetricsTable from './components/SecurityMetricsTable';
import AutomatedInsightsPanel from './components/AutomatedInsightsPanel';
import ComplianceFrameworkToggle from './components/ComplianceFrameworkToggle';
import ReportingPeriodSelector from './components/ReportingPeriodSelector';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ExecutiveSecurityPostureDashboard = () => {
  const [selectedFrameworks, setSelectedFrameworks] = useState(['soc2', 'iso27001']);
  const [selectedPeriod, setSelectedPeriod] = useState('quarter');
  const [customDateRange, setCustomDateRange] = useState({ start: '', end: '' });
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock data for KPI cards
  const kpiData = [
    {
      title: "Overall Security Score",
      score: 87.3,
      previousScore: 84.1,
      maxScore: 100,
      icon: "Shield",
      trend: "up",
      benchmark: 82.5,
      description: "Comprehensive security posture assessment"
    },
    {
      title: "Compliance Percentage",
      score: 94.7,
      previousScore: 91.2,
      maxScore: 100,
      icon: "CheckCircle",
      trend: "up",
      benchmark: 90.0,
      description: "Regulatory compliance across frameworks"
    },
    {
      title: "Incident Response Time",
      score: 2.3,
      previousScore: 3.1,
      maxScore: 8,
      icon: "Clock",
      trend: "down",
      benchmark: 4.0,
      description: "Average hours to incident resolution"
    },
    {
      title: "Risk Reduction",
      score: 78.9,
      previousScore: 72.4,
      maxScore: 100,
      icon: "TrendingDown",
      trend: "up",
      benchmark: 75.0,
      description: "Risk mitigation effectiveness"
    }
  ];

  // Mock data for security trends
  const trendData = [
    { date: "Jan 2024", securityScore: 82.1, compliance: 89.3, riskLevel: 28.5 },
    { date: "Feb 2024", securityScore: 83.7, compliance: 91.2, riskLevel: 26.8 },
    { date: "Mar 2024", securityScore: 85.2, compliance: 92.1, riskLevel: 24.3 },
    { date: "Apr 2024", securityScore: 84.9, compliance: 93.4, riskLevel: 25.1 },
    { date: "May 2024", securityScore: 86.1, compliance: 94.2, riskLevel: 22.7 },
    { date: "Jun 2024", securityScore: 87.3, compliance: 94.7, riskLevel: 21.4 },
    { date: "Jul 2024", securityScore: 88.1, compliance: 95.1, riskLevel: 20.2 },
    { date: "Aug 2024", securityScore: 87.8, compliance: 94.9, riskLevel: 21.8 }
  ];

  // Mock data for risk heat map
  const riskData = [
    { category: "Data Breach", impact: 5, likelihood: 2 },
    { category: "Insider Threat", impact: 4, likelihood: 3 },
    { category: "Ransomware", impact: 5, likelihood: 3 },
    { category: "Phishing", impact: 3, likelihood: 4 },
    { category: "DDoS Attack", impact: 3, likelihood: 2 },
    { category: "Supply Chain", impact: 4, likelihood: 2 },
    { category: "Cloud Misconfiguration", impact: 4, likelihood: 4 },
    { category: "IoT Vulnerabilities", impact: 3, likelihood: 3 },
    { category: "Social Engineering", impact: 4, likelihood: 4 },
    { category: "Zero-day Exploit", impact: 5, likelihood: 1 }
  ];

  // Mock data for security metrics table
  const metricsData = [
    {
      id: 1,
      department: "Information Technology",
      employees: 45,
      securityScore: 92.1,
      compliance: 96.3,
      incidents: 2,
      incidentTrend: -1,
      responseTime: 1.8,
      status: "Compliant",
      recentIncidents: [
        { type: "Phishing Attempt", severity: "low", date: "Aug 15" },
        { type: "Failed Login", severity: "low", date: "Aug 12" }
      ],
      complianceGaps: ["Multi-factor authentication rollout pending"],
      recommendations: ["Implement advanced email filtering", "Enhance user training program"]
    },
    {
      id: 2,
      department: "Human Resources",
      employees: 23,
      securityScore: 78.4,
      compliance: 88.7,
      incidents: 1,
      incidentTrend: 0,
      responseTime: 3.2,
      status: "Partial",
      recentIncidents: [
        { type: "Data Access Violation", severity: "medium", date: "Aug 10" }
      ],
      complianceGaps: ["GDPR data retention policies", "Employee background checks"],
      recommendations: ["Update data handling procedures", "Implement role-based access controls"]
    },
    {
      id: 3,
      department: "Finance",
      employees: 18,
      securityScore: 89.7,
      compliance: 94.1,
      incidents: 0,
      incidentTrend: -2,
      responseTime: 2.1,
      status: "Compliant",
      recentIncidents: [],
      complianceGaps: ["PCI DSS documentation updates"],
      recommendations: ["Maintain current security posture", "Regular penetration testing"]
    },
    {
      id: 4,
      department: "Operations",
      employees: 67,
      securityScore: 73.2,
      compliance: 82.4,
      incidents: 4,
      incidentTrend: 1,
      responseTime: 4.7,
      status: "Non-Compliant",
      recentIncidents: [
        { type: "Malware Detection", severity: "high", date: "Aug 16" },
        { type: "Unauthorized Access", severity: "medium", date: "Aug 14" },
        { type: "Policy Violation", severity: "low", date: "Aug 11" }
      ],
      complianceGaps: ["Security awareness training", "Endpoint protection deployment", "Access control review"],
      recommendations: ["Immediate security training", "Deploy EDR solutions", "Conduct security audit"]
    }
  ];

  // Mock data for automated insights
  const insightsData = [
    {
      id: 1,
      type: "trend",
      priority: "high",
      category: "Security Posture",
      title: "Security Score Improvement Trend Detected",
      description: `Your organization's security score has improved by 5.2 points over the past quarter, primarily driven by enhanced endpoint protection and improved employee security awareness. This upward trend indicates effective implementation of security initiatives.`,
      timestamp: "2 hours ago",
      metrics: [
        { label: "Score Increase", value: "+5.2" },
        { label: "Trend Duration", value: "12 weeks" }
      ],
      recommendations: [
        "Continue current security awareness programs",
        "Expand endpoint protection to remaining devices",
        "Consider advanced threat detection solutions"
      ],
      actionable: true
    },
    {
      id: 2,
      type: "anomaly",
      priority: "critical",
      category: "Compliance",
      title: "Compliance Gap Identified in Operations Department",
      description: `The Operations department shows a significant compliance gap with a score of 82.4%, falling below the organizational threshold of 90%. This requires immediate attention to avoid regulatory risks.`,
      timestamp: "4 hours ago",
      metrics: [
        { label: "Compliance Score", value: "82.4%" },
        { label: "Gap from Target", value: "-7.6%" }
      ],
      recommendations: [
        "Conduct immediate compliance audit",
        "Implement mandatory security training",
        "Review and update access controls"
      ],
      actionable: true
    },
    {
      id: 3,
      type: "recommendation",
      priority: "medium",
      category: "Risk Management",
      title: "Cloud Security Posture Optimization",
      description: `Analysis of your cloud infrastructure reveals opportunities for security enhancement. Current cloud misconfiguration risks are rated as medium-high priority based on impact and likelihood assessment.`,
      timestamp: "6 hours ago",
      metrics: [
        { label: "Risk Score", value: "16/25" },
        { label: "Affected Resources", value: "23" }
      ],
      recommendations: [
        "Implement cloud security posture management (CSPM)",
        "Regular configuration audits",
        "Automated compliance monitoring"
      ],
      actionable: false
    }
  ];

  // Available compliance frameworks
  const availableFrameworks = [
    { id: 'soc2', name: 'SOC 2', type: 'soc2', version: 'Type II' },
    { id: 'iso27001', name: 'ISO 27001', type: 'iso27001', version: '2013' },
    { id: 'nist', name: 'NIST CSF', type: 'nist', version: '1.1' },
    { id: 'gdpr', name: 'GDPR', type: 'gdpr', version: '2018' },
    { id: 'hipaa', name: 'HIPAA', type: 'hipaa', version: '2013' },
    { id: 'pci', name: 'PCI DSS', type: 'pci', version: '4.0' }
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLastUpdated(new Date());
    setIsRefreshing(false);
  };

  const handleExportPDF = () => {
    // Mock PDF export functionality
    console.log('Exporting executive summary PDF...');
  };

  const handleExportPowerPoint = () => {
    // Mock PowerPoint export functionality
    console.log('Exporting PowerPoint presentation...');
  };

  useEffect(() => {
    // Auto-refresh every hour
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 3600000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Executive Security Posture Dashboard - NeuroSentinel Analytics</title>
        <meta name="description" content="Strategic security oversight and compliance reporting for executive leadership" />
      </Helmet>
      <Header 
        userRole="executive"
        alertLevel="normal"
        systemHealth="healthy"
        onNavigate={() => {}}
        onAlertAcknowledge={() => {}}
        onEmergencyMode={() => {}}
      />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Executive Security Posture Dashboard
              </h1>
              <p className="text-text-secondary">
                Strategic security oversight and compliance reporting for leadership decision-making
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-sm text-text-secondary">
                Last updated: {lastUpdated?.toLocaleString()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                loading={isRefreshing}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPDF}
                iconName="FileText"
                iconPosition="left"
              >
                Export PDF
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleExportPowerPoint}
                iconName="Presentation"
                iconPosition="left"
              >
                Export PPT
              </Button>
            </div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ReportingPeriodSelector
              selectedPeriod={selectedPeriod}
              onPeriodChange={setSelectedPeriod}
              customDateRange={customDateRange}
              onCustomDateChange={setCustomDateRange}
            />
            <ComplianceFrameworkToggle
              selectedFrameworks={selectedFrameworks}
              onFrameworkChange={setSelectedFrameworks}
              availableFrameworks={availableFrameworks}
            />
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <SecurityScoreCard
                key={index}
                title={kpi?.title}
                score={kpi?.score}
                previousScore={kpi?.previousScore}
                maxScore={kpi?.maxScore}
                icon={kpi?.icon}
                trend={kpi?.trend}
                benchmark={kpi?.benchmark}
                description={kpi?.description}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Security Trends Chart */}
            <div className="lg:col-span-2">
              <SecurityTrendChart
                data={trendData}
                title="Security Posture Trends"
                height={400}
              />
            </div>

            {/* Risk Heat Map */}
            <div className="lg:col-span-1">
              <RiskHeatMap
                riskData={riskData}
                title="Risk Assessment Matrix"
              />
            </div>
          </div>

          {/* Security Metrics Table */}
          <div className="mb-8">
            <SecurityMetricsTable
              data={metricsData}
              title="Departmental Security Metrics"
            />
          </div>

          {/* Automated Insights Panel */}
          <div className="mb-8">
            <AutomatedInsightsPanel
              insights={insightsData}
              title="Automated Security Insights"
            />
          </div>

          {/* Footer Information */}
          <div className="bg-card rounded-lg border border-subtle p-6 shadow-primary">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Icon name="Shield" size={32} color="var(--color-primary)" className="mx-auto mb-2" />
                <h3 className="text-sm font-medium text-text-primary mb-1">Security Operations</h3>
                <p className="text-xs text-text-secondary">24/7 monitoring and incident response</p>
              </div>
              <div className="text-center">
                <Icon name="Award" size={32} color="var(--color-success)" className="mx-auto mb-2" />
                <h3 className="text-sm font-medium text-text-primary mb-1">Compliance Status</h3>
                <p className="text-xs text-text-secondary">Multi-framework compliance tracking</p>
              </div>
              <div className="text-center">
                <Icon name="TrendingUp" size={32} color="var(--color-warning)" className="mx-auto mb-2" />
                <h3 className="text-sm font-medium text-text-primary mb-1">Risk Management</h3>
                <p className="text-xs text-text-secondary">Proactive threat assessment and mitigation</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-subtle text-center">
              <p className="text-xs text-text-secondary">
                © {new Date()?.getFullYear()} NeuroSentinel Analytics. Executive Security Dashboard v2.1.0
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExecutiveSecurityPostureDashboard;