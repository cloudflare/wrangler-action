---
"wrangler-action": patch
---

Wait for `wrangler secret put` to finish before closing the "Uploading secrets" log group

With Wrangler versions before 3.4.0, the log group closed before the secrets were uploaded, and a failed upload skipped the "Failed to upload secrets." error handling.
