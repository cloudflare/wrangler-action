---
"wrangler-action": patch
---

Fix `preCommands` and `postCommands` being killed when a command prints more than 1 MiB of output.
