// types.ts
// Define the types used in the project here

export interface ChatRecord {
    id: number;
    content: string;
    timestamp: Date;
}

export interface Config {
    outputDir: string;
    logLevel: string;
}