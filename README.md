# webpack-bundle-analyzer issue #506 reproduction

Minimal reproduction for [issue #506](https://github.com/webpack/webpack-bundle-analyzer/issues/506).

## Bug
When reusing a single `BundleAnalyzerPlugin` instance across multiple compilers with different `output.path` values, the plugin uses the **last** compiler's path for all assets.

## Reproduce
```bash
npm install
npm run build
```

## Error
```
Error parsing bundle asset ".../dist/admin/app.bundle.js": no such file
```
