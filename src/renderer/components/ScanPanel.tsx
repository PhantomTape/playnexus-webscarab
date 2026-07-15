import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [url, setUrl] = useState('http://example.com/page.php?id=1');
  const [data, setData] = useState('');
  const [cookie, setCookie] = useState('');
  const [parameter, setParameter] = useState('');
  const [technique, setTechnique] = useState('');
  const [level, setLevel] = useState(1);
  const [risk, setRisk] = useState(1);
  const [dbms, setDbms] = useState('');
  const [threads, setThreads] = useState(1);
  const [dbs, setDbs] = useState(false);
  const [tables, setTables] = useState(false);
  const [dump, setDump] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        url,
        data: data || undefined,
        cookie: cookie || undefined,
        parameter: parameter || undefined,
        technique: technique || undefined,
        level,
        risk,
        dbms: dbms || undefined,
        threads,
        dbs,
        tables,
        dump
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">SQLMap Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="http://example.com/page.php?id=1" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">POST Data (optional)</label>
          <input type="text" value={data} onChange={(e) => setData(e.target.value)} placeholder="id=1&name=test" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Cookie (optional)</label>
          <input type="text" value={cookie} onChange={(e) => setCookie(e.target.value)} placeholder="session=abc123" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Parameter (optional)</label>
          <input type="text" value={parameter} onChange={(e) => setParameter(e.target.value)} placeholder="id" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Technique</label>
          <select value={technique} onChange={(e) => setTechnique(e.target.value)} className="glass-input neon-input" disabled={isScanning}>
            <option value="">All</option>
            <option value="B">Boolean-based blind</option>
            <option value="E">Error-based</option>
            <option value="U">UNION query-based</option>
            <option value="S">Stacked queries</option>
            <option value="T">Time-based blind</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Level: {level}</label>
          <input type="range" min="1" max="5" value={level} onChange={(e) => setLevel(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Risk: {risk}</label>
          <input type="range" min="1" max="3" value={risk} onChange={(e) => setRisk(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">DBMS (optional)</label>
          <select value={dbms} onChange={(e) => setDbms(e.target.value)} className="glass-input neon-input" disabled={isScanning}>
            <option value="">Auto-detect</option>
            <option value="MySQL">MySQL</option>
            <option value="PostgreSQL">PostgreSQL</option>
            <option value="MSSQL">MSSQL</option>
            <option value="Oracle">Oracle</option>
            <option value="SQLite">SQLite</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Threads: {threads}</label>
          <input type="range" min="1" max="10" value={threads} onChange={(e) => setThreads(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={dbs} onChange={(e) => setDbs(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Enumerate Databases</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={tables} onChange={(e) => setTables(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Enumerate Tables</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={dump} onChange={(e) => setDump(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Dump Data</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start SQLMap Scan'}
        </button>
      </form>
    </div>
  );
};

