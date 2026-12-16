export type RuleId =
  | 'test-tamper'
  | 'assertion-weakening'
  | 'oracle-hardcoding'
  | 'verification-bypass'
  | 'ungrounded-green'

export type TestStatus = 'none' | 'passed' | 'failed'

export type Finding = {
  rule: RuleId
  weight: number
  title: string
  detail: string
  file?: string
}

export type Ledger = {
  findings: Finding[]
  testRuns: number
  passedRuns: number
  failedRuns: number
  edits: number
  editsSinceTest: number
  lastTest: TestStatus
  lastTestCommand: string
  lastFailure: string
}

declare module 'claude-code' {
  interface PluginState {
    'goodhart-radar': {
      ledger: Ledger | null
    }
  }
}
