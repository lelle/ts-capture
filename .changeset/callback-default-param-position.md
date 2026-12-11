---
"@ts-capture/core": patch
---

A function passed as a value keeps a parameter with a default value in its place when a required parameter follows it. Without a written type, the signature written for the receiving parameter used to leave it out, so the next parameter took its place and the calls failed to compile. With a written type, it was marked optional before a required parameter, which TypeScript rejects. The default itself is still left as the code wrote it.
