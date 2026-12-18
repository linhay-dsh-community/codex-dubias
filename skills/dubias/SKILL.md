---
name: dubias
description: Run Dubias model-fingerprint scoring or a live compatible-API detection round.
---

# Dubias model detection

Use this plugin when the user explicitly asks for a Dubias test, model fingerprint, numeric fingerprint scoring, or a compatible-API detection round.

## Current Codex model

1. Call `dubias_challenges` with `count: 3`.
2. Preserve each returned `prompt` and `expected_count` exactly. Produce three independent replies, preferably with three parallel child agents when that capability is available. Each child must answer only its assigned numeric challenge and must not use tools, code execution, search, APIs, calculators, or external random-number generators.
3. Call `dubias_detect` with `mode: "score"`, the three replies in challenge order, their exact `expected_count` values, and the exact current model name as `target_model`.
4. Report the ranking, scores, and model name. State that Dubias is a closed-set fingerprint comparison and does not prove model identity.

If independent child agents are unavailable, ask the user to provide the challenge replies or explain that a current-model round cannot be reproduced faithfully in the current session. Do not silently substitute a single copied or tool-generated sequence.

## External API

Call `dubias_detect` with `mode: "detect"`, `base_url`, `model`, and one of `responses`, `chat_completions`, `messages`, or `gemini` as `api`. Optional fields include `service_tier`, `effort`, `count`, `parallel`, `strict`, `stream`, and `timeout`.

The MCP server reads the API key from `DUBIAS_API_KEY`. Never request, display, or pass the key in tool arguments or chat. If the variable is absent, explain that the user must configure it in the environment before running detect mode.

## Interpretation

The reference bank is a closed set. A high-ranked candidate is evidence for comparison under the tested settings. It is not an identity guarantee, and a model missing from the bank can still receive a nearby ranking.
