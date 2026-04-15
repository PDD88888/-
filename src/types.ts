// Type definitions
interface ChatRecord {
  id: string;
  content: string;
  timestamp: Date;
}

interface Config {
  maxRecords: number;
  logFilePath: string;
}