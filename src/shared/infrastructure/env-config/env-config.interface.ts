export interface EnvConfig {
  getAppPort(): number;
  getEnv(): string;
  getjwtSecret(): string;
  getjwtExpiresIn(): number;
}
