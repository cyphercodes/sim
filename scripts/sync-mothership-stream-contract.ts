import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

type ContractJson = {
  $schemaVersion: number
  name: string
  description: string
  eventTypes: string[]
  sessionKinds: string[]
  textChannels: string[]
  toolExecutors: string[]
  toolModes: string[]
  toolPhases: string[]
  toolOutcomes: string[]
  asyncToolRecordStatuses: string[]
  runKinds: string[]
  spanKinds: string[]
  resourceOps: string[]
}

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(SCRIPT_DIR, '..')
const DEFAULT_CONTRACT_PATH = resolve(
  ROOT,
  '../copilot/copilot/contracts/mothership-stream-v1.contract.json'
)
const OUTPUT_PATH = resolve(ROOT, 'apps/sim/lib/copilot/generated/mothership-stream-v1.ts')

function toUnion(values: string[]) {
  return values.map((value) => `'${value}'`).join(' | ')
}

function renderContract(contract: ContractJson) {
  return `// AUTO-GENERATED FILE. DO NOT EDIT.
// Source: copilot/copilot/contracts/mothership-stream-v1.contract.json

export const MOTHERSHIP_STREAM_V1_SCHEMA_VERSION = ${contract.$schemaVersion} as const
export const MOTHERSHIP_STREAM_V1_CONTRACT_NAME = '${contract.name}' as const

export type MothershipStreamV1EventType = ${toUnion(contract.eventTypes)}
export type MothershipStreamV1SessionKind = ${toUnion(contract.sessionKinds)}
export type MothershipStreamV1TextChannel = ${toUnion(contract.textChannels)}
export type MothershipStreamV1ToolExecutor = ${toUnion(contract.toolExecutors)}
export type MothershipStreamV1ToolMode = ${toUnion(contract.toolModes)}
export type MothershipStreamV1ToolPhase = ${toUnion(contract.toolPhases)}
export type MothershipStreamV1ToolOutcome = ${toUnion(contract.toolOutcomes)}
export type MothershipStreamV1AsyncToolRecordStatus = ${toUnion(contract.asyncToolRecordStatuses)}
export type MothershipStreamV1RunKind = ${toUnion(contract.runKinds)}
export type MothershipStreamV1SpanKind = ${toUnion(contract.spanKinds)}
export type MothershipStreamV1ResourceOp = ${toUnion(contract.resourceOps)}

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
`
}

async function main() {
  const checkOnly = process.argv.includes('--check')
  const inputPathArg = process.argv.find((arg) => arg.startsWith('--input='))
  const inputPath = inputPathArg ? resolve(ROOT, inputPathArg.slice('--input='.length)) : DEFAULT_CONTRACT_PATH

  const raw = await readFile(inputPath, 'utf8')
  const contract = JSON.parse(raw) as ContractJson
  const rendered = renderContract(contract)

  if (checkOnly) {
    const existing = await readFile(OUTPUT_PATH, 'utf8').catch(() => null)
    if (existing !== rendered) {
      throw new Error(
        `Generated mothership stream contract is stale. Run: bun run mothership:generate`
      )
    }
    return
  }

  await mkdir(dirname(OUTPUT_PATH), { recursive: true })
  await writeFile(OUTPUT_PATH, rendered, 'utf8')
}

await main()
