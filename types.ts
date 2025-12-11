
export enum AttackType {
  BruteForce = 'BruteForce',
  Dictionary = 'Dictionary',
  RainbowTable = 'RainbowTable',
}

export enum AttackStatus {
  Idle = 'Idle',
  Running = 'Running',
  Success = 'Success',
  Failure = 'Failure',
}

export interface AttackResult {
  found: boolean;
  password?: string;
  attempts: number;
  time: number; // in milliseconds
  hash?: string;
}
