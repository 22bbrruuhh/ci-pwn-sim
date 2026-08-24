# ci-pwn-sim

Standalone reproduction of the gemini-cli CI privilege chain for an OSS VRP report.

Two workflows mirror the upstream pattern:

- `Trigger E2E` fires on every pull request and saves the PR head repo and SHA into an artifact.
- `Testing: E2E (Chained)` and `E2E Test (Sim)` fire on that workflow_run event, download the artifact, and use its values.

The sim intentionally shows what happens when artifact values override the event payload.
