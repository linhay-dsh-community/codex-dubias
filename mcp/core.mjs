import { generateChallenges, loadDetector, parseNumbers } from '../vendor/lmfpd-sdk/index.js'

const APIS = new Set(['responses', 'chat_completions', 'messages', 'gemini'])
const SERVICE_TIERS = new Set(['flex', 'default', 'fast', 'ultrafast'])

let detectorPromise

export function getChallenges(count = 3) {
  const normalized = Number(count)
  if (!Number.isSafeInteger(normalized) || normalized < 1 || normalized > 3) {
    throw new Error('count must be an integer from 1 to 3.')
  }
  return generateChallenges(normalized).map(challenge => ({
    expected_count: challenge.expected_count,
    prompt: challenge.prompt,
  }))
}

export function prepareScoreInput(raw) {
  const input = raw && typeof raw === 'object' ? raw : {}
  if (!Array.isArray(input.replies) || input.replies.length < 1 || input.replies.length > 3) {
    throw new Error('replies must contain one to three items.')
  }
  const replies = input.replies.map((reply, index) => {
    const text = String(reply?.text ?? '')
    const expectedCount = Number(reply?.expected_count)
    if (!text.trim()) throw new Error(`replies[${index}].text is required.`)
    if (!Number.isSafeInteger(expectedCount) || expectedCount < 1) {
      throw new Error(`replies[${index}].expected_count must be a positive integer.`)
    }
    const parsedCount = parseNumbers(text).length
    if (parsedCount !== expectedCount) {
      throw new Error(`replies[${index}] contains ${parsedCount} valid integers, expected exactly ${expectedCount}.`)
    }
    return { text, expected_count: expectedCount }
  })
  const strict = Boolean(input.strict)
  if (strict && replies.length !== 3) throw new Error('strict scoring requires exactly three replies.')
  return {
    replies,
    strict,
    target_model: String(input.target_model ?? '').trim(),
  }
}

export function prepareDetectInput(raw, apiKey = process.env.DUBIAS_API_KEY) {
  const input = raw && typeof raw === 'object' ? raw : {}
  const baseUrl = String(input.base_url ?? '').trim()
  const model = String(input.model ?? '').trim()
  const api = input.api ?? 'responses'
  const serviceTier = input.service_tier ?? 'default'
  const count = input.count === undefined ? 3 : Number(input.count)
  const parallel = input.parallel === undefined ? 3 : Number(input.parallel)
  const timeout = input.timeout === undefined ? 120 : Number(input.timeout)
  if (!baseUrl || !model) throw new Error('base_url and model are required for detect mode.')
  if (!APIS.has(api)) throw new Error('api must be responses, chat_completions, messages, or gemini.')
  if (!SERVICE_TIERS.has(serviceTier)) throw new Error('service_tier must be flex, default, fast, or ultrafast.')
  if (!Number.isSafeInteger(count) || count < 1 || count > 3) throw new Error('count must be an integer from 1 to 3.')
  if (!Number.isSafeInteger(parallel) || parallel < 1 || parallel > 3) throw new Error('parallel must be an integer from 1 to 3.')
  if (!Number.isFinite(timeout) || (timeout !== 0 && (timeout < 0.001 || timeout > 2147483.647))) {
    throw new Error('timeout must be 0 (no timeout) or between 0.001 and 2147483.647 seconds.')
  }
  const strict = Boolean(input.strict)
  if (strict && count !== 3) throw new Error('strict detection requires count 3.')
  if (!String(apiKey ?? '').trim()) throw new Error('Set DUBIAS_API_KEY before using detect mode.')
  return {
    baseUrl,
    model,
    api,
    apiKey: String(apiKey).trim(),
    serviceTier,
    effort: String(input.effort ?? ''),
    count,
    parallel: Math.min(parallel, count),
    strict,
    stream: input.stream === undefined ? true : Boolean(input.stream),
    timeout,
  }
}

async function getDetector() {
  detectorPromise ??= loadDetector().catch(error => {
    detectorPromise = undefined
    throw error
  })
  return detectorPromise
}

export async function scoreReplies(raw) {
  const input = prepareScoreInput(raw)
  const detector = await getDetector()
  return {
    mode: 'score',
    target_model: input.target_model || null,
    analysis: detector.analyze(input.replies, { strict: input.strict }),
  }
}

export async function detectApi(raw) {
  const input = prepareDetectInput(raw)
  const detector = await getDetector()
  const { apiKey, ...config } = input
  const result = await detector.detect({
    baseUrl: config.baseUrl,
    apiKey,
    model: config.model,
    api: config.api,
    effort: config.effort,
    serviceTier: config.serviceTier,
    count: config.count,
    parallel: config.parallel,
    strict: config.strict,
    stream: config.stream,
    timeout: config.timeout,
  })
  return { mode: 'detect', target_model: input.model, ...result }
}
