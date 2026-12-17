# Grant calendar architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Teams read long notices only to learn they do not qualify. This build checks eligibility with plain rules, shows why, and drafts only for grants worth the time.

```mermaid
flowchart LR
  S0["Find grants"] --> S1
  S1["Pull the rules"] --> S2
  S2["Check eligibility"] --> S3
  S3["Check the deadline"] --> S4
  S4["Draft sections"] --> S5
  S5["Person reviews"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **days remaining** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Rules decide eligibility, not the model
- Each decision points to the notice
- A person reviews before anything is submitted

## Integration boundary

The broader architecture involves LangGraph, Python, RAG, Vector database, PostgreSQL, LLM APIs. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
