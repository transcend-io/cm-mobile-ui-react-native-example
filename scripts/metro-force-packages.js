const path = require('path');

function packageNameOf(moduleName) {
  if (
    moduleName.startsWith('.') ||
    moduleName.startsWith('/') ||
    path.isAbsolute(moduleName)
  ) {
    return null;
  }
  if (moduleName.startsWith('@')) {
    const [scope, name] = moduleName.split('/');
    return name ? `${scope}/${name}` : null;
  }
  return moduleName.split('/')[0];
}

/**
 * Metro only consults extraNodeModules after nodeModulesPaths fail. In this
 * repo the wrong copy of a package is often hoisted to the root, so pinning
 * extraNodeModules is not enough — intercept resolution first.
 */
function forcePackages(config, extraNodeModules) {
  config.resolver.extraNodeModules = {
    ...(config.resolver.extraNodeModules || {}),
    ...extraNodeModules,
  };

  config.resolver.resolveRequest = (context, moduleName, platform) => {
    const pkgName = packageNameOf(moduleName);
    const targetDir = pkgName ? extraNodeModules[pkgName] : null;
    if (targetDir) {
      return context.resolveRequest(
        {
          ...context,
          originModulePath: path.join(targetDir, 'package.json'),
          nodeModulesPaths: [path.dirname(targetDir)],
          extraNodeModules: {
            ...(context.extraNodeModules || {}),
            ...extraNodeModules,
          },
          disableHierarchicalLookup: true,
        },
        moduleName,
        platform,
      );
    }
    return context.resolveRequest(context, moduleName, platform);
  };

  return config;
}

module.exports = { forcePackages, packageNameOf };
