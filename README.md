# Codex Dubias plugin

A Codex plugin port of the Dubias language-model fingerprint detector.

- `dubias_challenges` generates the SDK's one-to-three numeric challenges.
- `dubias_detect` scores pasted replies or runs a live detection round against OpenAI Responses, OpenAI Chat Completions, Anthropic Messages, or Gemini-compatible APIs.
- Detect mode reads `DUBIAS_API_KEY` from the MCP process environment. The key is never a tool argument.
- Results are rankings within Dubias's reference bank. They are not proof of model identity.

The first detector call downloads and caches the public reference data through `lmfpd-sdk`. Node 22 or newer is required.

## Install from the community index

```sh
codex plugin marketplace add linhay-dsh-community/.github
codex plugin add codex-dubias@linhay-dsh-community
```

After installation, start a new Codex session so the MCP server and skill are loaded.
