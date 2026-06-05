# dFlow builder commands — Buildpacks test

Minimal public repo for testing dFlow **custom start commands** with the **Buildpacks** builder.

There is no Procfile and the default `npm start` script is intentionally wrong.

## Suggested dFlow settings

| Setting | Value |
| --- | --- |
| Repository | `https://github.com/manikanta9176/dflow-builder-commands-buildpacks-test` |
| Builder | Buildpacks |
| Build command | _(leave empty — buildpacks auto-detect the build)_ |
| Start command | `node server.js` |
| Port mapping | `http:80:3000` |

## Expected deploy behavior

1. dFlow applies the start command via `ps:set start-cmd` or falls back to `DOKKU_START_CMD`.
2. The container runs `node server.js` on port `3000`.
3. `GET /` returns:

```json
{"ok":true,"source":"custom-start-command-test","builder":"buildpacks"}
```
