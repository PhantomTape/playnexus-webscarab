import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="empty-state">
          <div className="empty-icon">💉</div>
          <h3>Ready to Test</h3>
          <p>Configure and start a SQLMap scan to detect SQL injection vulnerabilities</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">SQL Injection Results</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Findings:</span>
            <span className="info-value">{result.findings?.length || 0}</span>
          </span>
          {result.database && (
            <span className="info-item">
              <span className="info-label">Database:</span>
              <span className="info-value">{result.database}</span>
            </span>
          )}
        </div>
      </div>

      <div className="results-content">
        {result.findings && result.findings.length > 0 ? (
          <div className="findings-list">
            {result.findings.map((finding: any, index: number) => (
              <div key={index} className="finding-card glass-card">
                <div className="finding-header">
                  <div className="finding-title">
                    <span className="finding-name">{finding.title}</span>
                    <span className={`risk-badge risk-${finding.risk}`}>Risk {finding.risk}</span>
                  </div>
                </div>
                <div className="finding-details">
                  <div className="detail-row">
                    <span className="detail-label">Parameter:</span>
                    <span className="detail-value">{finding.parameter}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Type:</span>
                    <span className="detail-value">{finding.type}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Technique:</span>
                    <span className="detail-value">{finding.technique}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Confidence:</span>
                    <span className="detail-value">{finding.confidence}%</span>
                  </div>
                  {finding.dbms && (
                    <div className="detail-row">
                      <span className="detail-label">DBMS:</span>
                      <span className="detail-value">{finding.dbms}</span>
                    </div>
                  )}
                </div>
                <div className="payload-section">
                  <div className="payload-label">Payload:</div>
                  <div className="payload-code">{finding.payload}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No SQL Injection Found</h3>
            <p>The scan completed but no SQL injection vulnerabilities were detected</p>
          </div>
        )}
      </div>
    </div>
  );
};

