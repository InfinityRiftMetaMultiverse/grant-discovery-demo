# Grant calendar contract

[Overview](../README.md) · [Rules](../rules.js)

## Skip if the deadline is closer than

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 0 days | 15 days | 45 days | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "G-141",
  "in": "STEM grant: nonprofits, any state, 40 days left",
  "t": [
    "nonprofit"
  ],
  "st": "any",
  "d": 40
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "G-141",
  "result": "done",
  "out": "Draft started",
  "why": "Type, state and deadline all pass"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
