// AUTO-GENERATED FILE. DO NOT EDIT.
// Source: copilot/copilot/contracts/mothership-stream-v1.contract.json

export const MOTHERSHIP_STREAM_V1_SCHEMA_VERSION = 1 as const
export const MOTHERSHIP_STREAM_V1_CONTRACT_NAME = 'mothership-stream-v1' as const

export type MothershipStreamV1EventType =
  | 'session'
  | 'text'
  | 'tool'
  | 'span'
  | 'resource'
  | 'run'
  | 'error'
  | 'complete'
export type MothershipStreamV1SessionKind = 'trace' | 'chat' | 'title' | 'start'
export type MothershipStreamV1TextChannel = 'assistant' | 'thinking'
export type MothershipStreamV1ToolExecutor = 'go' | 'sim' | 'client'
export type MothershipStreamV1ToolMode = 'sync' | 'async'
export type MothershipStreamV1ToolPhase = 'call' | 'result'
export type MothershipStreamV1ToolOutcome =
  | 'success'
  | 'error'
  | 'cancelled'
  | 'skipped'
  | 'rejected'
export type MothershipStreamV1AsyncToolRecordStatus =
  | 'pending'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'delivered'
export type MothershipStreamV1RunKind =
  | 'checkpoint_pause'
  | 'resumed'
  | 'compaction_start'
  | 'compaction_done'
export type MothershipStreamV1SpanKind = 'subagent'
export type MothershipStreamV1ResourceOp = 'upsert' | 'remove'

export interface MothershipStreamV1Scope {
  lane: 'main' | 'subagent'
  agentId?: string
  parentToolCallId?: string
}

export interface MothershipStreamV1EventEnvelope {
  v: typeof MOTHERSHIP_STREAM_V1_SCHEMA_VERSION
  type: MothershipStreamV1EventType
  seq: number
  ts: string
  stream: {
    streamId: string
    chatId?: string
    cursor?: string
  }
  trace?: { requestId: string; spanId?: string }
  scope?: MothershipStreamV1Scope
  payload: Record<string, unknown>
}

export interface MothershipStreamV1ToolCallDescriptor {
  toolCallId: string
  toolName: string
  arguments: Record<string, unknown>
  executor: MothershipStreamV1ToolExecutor
  mode: MothershipStreamV1ToolMode
  phase: MothershipStreamV1ToolPhase
  requiresConfirmation?: boolean
}

export interface MothershipStreamV1ToolResultPayload {
  success: boolean
  output?: unknown
  error?: string
}

export interface MothershipStreamV1ResumeToolResult {
  toolCallId: string
  success: boolean
  output?: unknown
  error?: string
}

export interface MothershipStreamV1ResumeRequest {
  checkpointId: string
  results: MothershipStreamV1ResumeToolResult[]
}
