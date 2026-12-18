---
description: Run a Dubias numeric fingerprint test for the current model or a compatible API.
---

# Dubias fingerprint test

## Preflight

- Confirm that the user explicitly requested a Dubias test or model fingerprint check.
- For a current-model test, confirm that the session can produce three independent challenge replies. Do not claim a faithful current-model result from one copied sequence.
- For external API detection, confirm the requested base URL and model are present. The API key must already be available as `DUBIAS_API_KEY`.

## Plan

- Current model: generate three challenges, collect independent replies, then score them in order.
- External API: run the SDK detection round with the selected API format and summarize its returned analysis.
- Keep the result framed as a closed-set ranking, never as proof of model identity.

## Commands

Use the `dubias_challenges` and `dubias_detect` MCP tools described by the Dubias skill. Preserve challenge wording and expected counts exactly. Never pass an API key as an argument.

## Verification

- Confirm every scored reply has exactly the expected number of valid integers from 1 through 355.
- Confirm the result includes the tested model or target model when one was supplied.
- Confirm the final explanation says that the ranking is closed-set evidence.

## Summary

Report the mode, target model, top ranking, scores, and any partial or unscorable status. Mention missing configuration or incomplete independent samples clearly.

## Next Steps

Offer to rerun with three complete samples, fixed API settings, or a different compatible endpoint when the result is partial or unscorable.
