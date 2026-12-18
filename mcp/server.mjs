import { pathToFileURL } from 'node:url'
import { detectApi, getChallenges, scoreReplies } from './core.mjs'

const TOOLS = [
  {
    name: 'dubias_challenges',
    title: 'Generate Dubias challenges',
    description: 'Generate one to three SDK-authored numeric challenges for independent model replies. Preserve each prompt and expected_count exactly when answering.',
    inputSchema: {
      type: 'object',
      properties: { count: { type: 'integer', minimum: 1, maximum: 3, default: 3 } },
      additionalProperties: false,
    },
  },
  {
    name: 'dubias_detect',
    title: 'Score or detect with Dubias',
    description: 'Score one to three pasted numeric challenge replies, or run a live closed-set fingerprint test against a configured compatible API. Results are rankings within the reference bank and are not proof of identity. Detect mode reads DUBIAS_API_KEY from the MCP process environment and never accepts a key as a tool argument.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['score', 'detect'], default: 'score' },
        replies: { type: 'array', items: { type: 'object', properties: { text: { type: 'string' }, expected_count: { type: 'integer', minimum: 1 } }, required: ['text', 'expected_count'], additionalProperties: false }, minItems: 1, maxItems: 3 },
        target_model: { type: 'string' },
        base_url: { type: 'string' },
        model: { type: 'string' },
        api: { type: 'string', enum: ['responses', 'chat_completions', 'messages', 'gemini'] },
        service_tier: { type: 'string', enum: ['flex', 'default', 'fast', 'ultrafast'] },
        effort: { type: 'string' },
        count: { type: 'integer', minimum: 1, maximum: 3 },
        parallel: { type: 'integer', minimum: 1, maximum: 3 },
        strict: { type: 'boolean' },
        stream: { type: 'boolean' },
        timeout: { type: 'number', minimum: 0, maximum: 2147483.647 },
      },
      required: ['mode'],
      additionalProperties: false,
    },
  },
]

function response(id, result) {
  return JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n'
}

function errorResponse(id, code, message) {
  return response(id, { isError: true, content: [{ type: 'text', text: message }] })
}

async function handle(message) {
  const { id, method, params = {} } = message
  if (method === 'notifications/initialized' || method === 'notifications/cancelled') return null
  if (method === 'ping') return response(id, {})
  if (method === 'initialize') {
    return response(id, {
      protocolVersion: typeof params.protocolVersion === 'string' ? params.protocolVersion : '2025-06-18',
      capabilities: { tools: {} },
      serverInfo: { name: 'codex-dubias', version: '0.1.0' },
    })
  }
  if (method === 'tools/list') return response(id, { tools: TOOLS })
  if (method === 'tools/call') {
    const name = params.name
    const args = params.arguments && typeof params.arguments === 'object' ? params.arguments : {}
    try {
      let value
      if (name === 'dubias_challenges') value = { challenges: getChallenges(args.count ?? 3) }
      else if (name === 'dubias_detect') value = args.mode === 'detect' ? await detectApi(args) : await scoreReplies(args)
      else return errorResponse(id, -32602, `Unknown tool: ${String(name)}`)
      return response(id, { content: [{ type: 'text', text: JSON.stringify(value) }], structuredContent: value })
    } catch (error) {
      return errorResponse(id, -32000, error instanceof Error ? error.message : String(error))
    }
  }
  if (id === undefined) return null
  return response(id, { error: { code: -32601, message: `Method not found: ${String(method)}` } })
}

export async function runServer(input = process.stdin, output = process.stdout) {
  let buffer = ''
  for await (const chunk of input) {
    buffer += chunk.toString()
    let newline
    while ((newline = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, newline).replace(/\r$/, '')
      buffer = buffer.slice(newline + 1)
      if (!line.trim()) continue
      let message
      try { message = JSON.parse(line) } catch { output.write(errorResponse(null, -32700, 'Invalid JSON')) ; continue }
      const result = await handle(message)
      if (result !== null) output.write(result)
    }
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) await runServer()
