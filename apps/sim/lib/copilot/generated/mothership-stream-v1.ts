// AUTO-GENERATED FILE. DO NOT EDIT.
//

/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1EventType".
 */
export type MothershipStreamV1EventType =
  | "session"
  | "text"
  | "tool"
  | "span"
  | "resource"
  | "run"
  | "error"
  | "complete";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1SessionKind".
 */
export type MothershipStreamV1SessionKind = "trace" | "chat" | "title" | "start";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1TextChannel".
 */
export type MothershipStreamV1TextChannel = "assistant" | "thinking";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolExecutor".
 */
export type MothershipStreamV1ToolExecutor = "go" | "sim" | "client";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolMode".
 */
export type MothershipStreamV1ToolMode = "sync" | "async";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolPhase".
 */
export type MothershipStreamV1ToolPhase = "call" | "result";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolOutcome".
 */
export type MothershipStreamV1ToolOutcome = "success" | "error" | "cancelled" | "skipped" | "rejected";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1AsyncToolRecordStatus".
 */
export type MothershipStreamV1AsyncToolRecordStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "cancelled"
  | "delivered";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1RunKind".
 */
export type MothershipStreamV1RunKind = "checkpoint_pause" | "resumed" | "compaction_start" | "compaction_done";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1SpanKind".
 */
export type MothershipStreamV1SpanKind = "subagent";
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ResourceOp".
 */
export type MothershipStreamV1ResourceOp = "upsert" | "remove";

/**
 * Shared execution-oriented mothership stream contract from Go to Sim.
 */
export interface MothershipStreamV1EventEnvelope {
  v: 1;
  type: MothershipStreamV1EventType;
  seq: number;
  ts: string;
  stream: MothershipStreamV1StreamRef;
  trace?: MothershipStreamV1Trace;
  scope?: MothershipStreamV1StreamScope;
  payload: {
    [k: string]: unknown;
  };
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1StreamRef".
 */
export interface MothershipStreamV1StreamRef {
  streamId: string;
  chatId?: string;
  cursor?: string;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1Trace".
 */
export interface MothershipStreamV1Trace {
  requestId: string;
  spanId?: string;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1StreamScope".
 */
export interface MothershipStreamV1StreamScope {
  lane: "main" | "subagent";
  agentId?: string;
  parentToolCallId?: string;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1StreamCursor".
 */
export interface MothershipStreamV1StreamCursor {
  streamId: string;
  cursor: string;
  seq: number;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolCallDescriptor".
 */
export interface MothershipStreamV1ToolCallDescriptor {
  toolCallId: string;
  toolName: string;
  arguments: {
    [k: string]: unknown;
  };
  executor: MothershipStreamV1ToolExecutor;
  mode: MothershipStreamV1ToolMode;
  phase: MothershipStreamV1ToolPhase;
  requiresConfirmation?: boolean;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ToolResultPayload".
 */
export interface MothershipStreamV1ToolResultPayload {
  success: boolean;
  output?: unknown;
  error?: string;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ResumeToolResult".
 */
export interface MothershipStreamV1ResumeToolResult {
  toolCallId: string;
  success: boolean;
  output?: unknown;
  error?: string;
}
/**
 * This interface was referenced by `MothershipStreamV1EventEnvelope`'s JSON-Schema
 * via the `definition` "MothershipStreamV1ResumeRequest".
 */
export interface MothershipStreamV1ResumeRequest {
  checkpointId: string;
  results: MothershipStreamV1ResumeToolResult[];
}
