import test from 'node:test'
import assert from 'node:assert/strict'
import { getChallenges, prepareDetectInput, prepareScoreInput } from '../mcp/core.mjs'

test('generates the requested number of challenges with bounded counts', () => {
  const challenges = getChallenges(3)
  assert.equal(challenges.length, 3)
  for (const challenge of challenges) {
    assert.equal(typeof challenge.prompt, 'string')
    assert.match(challenge.prompt, /355/)
    assert.ok(Number.isInteger(challenge.expected_count))
    assert.ok(challenge.expected_count >= 292 && challenge.expected_count <= 332)
  }
})

test('rejects score replies whose valid integer count differs from expected_count', () => {
  assert.throws(() => prepareScoreInput({ replies: [{ text: '1, 2, 3', expected_count: 4 }] }), /expected exactly 4/)
})

test('accepts exact score replies and never accepts an API key field', () => {
  const result = prepareScoreInput({
    target_model: 'test-model',
    replies: [{ text: '1, 2, 3', expected_count: 3 }],
  })
  assert.deepEqual(result.replies, [{ text: '1, 2, 3', expected_count: 3 }])
  assert.equal(result.target_model, 'test-model')
})

test('validates detect mode and reads the key from the environment argument', () => {
  const result = prepareDetectInput({ base_url: 'https://example.test/v1', model: 'test-model', api: 'gemini' }, 'secret')
  assert.equal(result.apiKey, 'secret')
  assert.equal(result.api, 'gemini')
  assert.equal(result.parallel, 3)
  assert.throws(() => prepareDetectInput({ base_url: 'https://example.test/v1', model: 'test-model' }, ''), /DUBIAS_API_KEY/)
  assert.throws(() => prepareDetectInput({ base_url: 'https://example.test/v1', model: 'test-model', api: 'unknown' }, 'secret'), /api must be/)
})
