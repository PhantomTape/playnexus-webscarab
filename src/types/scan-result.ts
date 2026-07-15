export interface SQLMapResult {
  id: string;
  target: string;
  technique?: string;
  level?: number;
  risk?: number;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  findings: SQLMapFinding[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  database?: string;
  os?: string;
  error?: string;
}

export interface SQLMapFinding {
  parameter: string;
  type: string;
  title: string;
  payload: string;
  technique: string;
  dbms?: string;
  os?: string;
  level: number;
  risk: number;
  confidence: number;
  timestamp: Date;
  request?: string;
  response?: string;
}

export interface SQLMapOptions {
  url: string;
  data?: string;
  cookie?: string;
  headers?: string;
  method?: 'GET' | 'POST';
  parameter?: string;
  technique?: string;
  level?: number;
  risk?: number;
  dbms?: string;
  os?: string;
  batch?: boolean;
  threads?: number;
  timeout?: number;
  retries?: number;
  tamper?: string;
  userAgent?: string;
  randomize?: string;
  proxy?: string;
  tor?: boolean;
  checkWaf?: boolean;
  identifyWaf?: boolean;
  skipWaf?: boolean;
  dbs?: boolean;
  tables?: boolean;
  columns?: boolean;
  dump?: boolean;
  dumpAll?: boolean;
  search?: boolean;
  sqlQuery?: string;
  sqlShell?: boolean;
  osShell?: boolean;
  osPwn?: boolean;
  osSmb?: boolean;
  fileRead?: string;
  fileWrite?: string;
  fileDest?: string;
}

