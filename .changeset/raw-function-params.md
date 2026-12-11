---
"@ts-capture/core": patch
"@ts-capture/vite": patch
---

A function value that no transform has reprinted, such as one from a dependency, has its parameters read in full. A parameter list over several lines used to be read as empty, and a comment, a call or an arrow in a default value cut the list short, so the type written for it took fewer parameters than the function has and calls passing a fuller function failed to compile.
