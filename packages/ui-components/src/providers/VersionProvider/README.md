# `VersionProvider`

Use the hook `useVersion()` to get an object with:

- packageMeta
- packageName
- packageVersion
- `isLoading` while the package metadata loads
- `isReadmeLoading` while the README loads or retries without cached data

The provider must be

```jsx
function CustomComponent() {
  const { packageMeta, packageName, packageVersion } = useVersion();
  return <div />;
}

<Route path={Routes.PACKAGE}>
  <VersionProvider>
    <CustomComponent />
  </VersionProvider>
</Route>;
```
