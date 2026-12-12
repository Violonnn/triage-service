A small HTTP service that turns a messy, multilingual incident report into validated structured data, plus an eval script that measures how accurate it is.

Phase 1: Created reusable LLM.js module with a test caller try.js 
          - Async/await functions, SDK, Client, variables, try/catch, APIs, objects

Phase 2: Structured Input
          - Integrated loop for triage(prompt, generate, JSON parse functions). Initialized Schema using zod and testing using Vitest