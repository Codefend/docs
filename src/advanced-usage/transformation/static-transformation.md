# Static transformation

Static mappings assign explicit replacement text to chosen names. They let separately built components agree on a name when all use the same mapping. A useful application is [shared JSON and XML fields between systems](/examples/shared-data): rename the field in every producer and its references in every consumer together. Participants can be apps, services, games and game servers, Arduino boards, or other devices; backend/frontend communication is one example.

Merge this fragment into your configuration:

```json
{
  "transformation": {
    "static": [
      { "from": "m_name", "to": "fieldA" },
      { "from": "m_age", "to": "fieldB" }
    ]
  }
}
```

Input:

```js
const user = { m_name: "Ada", m_age: 37 };
console.log(user.m_name);
```

Output:

```js
const user = { fieldA: "Ada", fieldB: 37 };
console.log(user.fieldA);
```

Static targets are used as supplied, including case and whitespace. The prefix is not added. Use valid, collision-free names and avoid accidental trailing spaces.

An explicit mapping is added to the replacement map even if the discovery parser did not select that word. Source contents and path text can both be affected. From Codefend 3.3.0, static keys match literal, case-sensitive text; regex metacharacters are not interpreted as patterns, and inserted replacement text is not processed again. Static replacement is still textual rather than syntax-aware: choose distinct names, avoid collisions, and verify the output, including longer text containing a static key.

## Shared data formats

If the participating systems' source uses `m_name` and the same static mapping, they can agree on `fieldA` in their generated code. For JSON, that covers the serialized key and the consumer's property access. For XML, it can cover element names, attribute names, and lookup strings. Keep one versioned mapping source for all builds; automatic names allocated in independent runs are not a shared protocol contract.

The [complete shared-data guide](/examples/shared-data) includes a mapping file, original and generated code, a JSON/XML round trip, and integration guidance. The same approach can apply to other controlled text-based formats when the replacements preserve their syntax.

This changes field names; it does not encrypt values, authenticate requests, or protect network traffic. Third-party clients, older app/game/device versions, and stored data may still depend on the original field names, so treat a mapping change as a data-contract migration.

Keep transport security and authentication in your normal application stack. Codefend does not replace either.
