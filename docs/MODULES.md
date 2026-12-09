# Module development

[Home](../README.md) · [Architecture](ARCHITECTURE.md)

The registry lives in frontend/src/modules.tsx. Each entry defines id, title, group and render(snapshot). The supported group names are Hardware, Services and Operations.

| Group | Default modules |
| --- | --- |
| Hardware | hardware, storage, network |
| Services | virtualization, services, containers |
| Operations | events, security |

## Add a module

1. Choose a stable, unique ID and one of the supported groups.
2. Add a React component or render function and register it in the modules array.
3. Reuse the Snapshot type or extend both the backend response and frontend type together.
4. Handle missing data explicitly; don't invent a successful status.
5. Rebuild, test navigation, customize controls and mobile layout.

Example entry to insert into the registry:

```tsx
{
  id: 'memory-detail',
  title: 'Memory detail',
  group: 'Hardware',
  render: s => <div>{s.ramUsed} / {s.ramTotal} GB</div>
},
```

New IDs may not appear in an already saved layout until restored from the module library or after Reset layout. Do not change stable IDs without a migration. The current registry is compile-time, not a runtime plugin marketplace. Arbitrary groups, independent data fetching, resizing and cross-group moves are not supported yet.
