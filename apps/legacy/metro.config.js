const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const { forcePackages } = require('../../scripts/metro-force-packages');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

function resolvePkg(name, from = projectRoot) {
  return path.dirname(
    require.resolve(`${name}/package.json`, { paths: [from] }),
  );
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(projectRoot);

config.watchFolders = [monorepoRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];
// Shared src/ lives at the repo root. Hierarchical lookup would resolve
// react-native from the root (0.83) instead of this app (0.75).
config.resolver.disableHierarchicalLookup = true;
const reactNative = resolvePkg('react-native');
forcePackages(config, {
  react: resolvePkg('react'),
  'react-native': reactNative,
  'react-native-svg': resolvePkg('react-native-svg'),
  'react-native-safe-area-context': resolvePkg(
    'react-native-safe-area-context',
  ),
  'react-devtools-core': resolvePkg('react-devtools-core', reactNative),
  scheduler: resolvePkg('scheduler', reactNative),
  '@react-native/virtualized-lists': resolvePkg(
    '@react-native/virtualized-lists',
    reactNative,
  ),
  '@react-native/normalize-colors': resolvePkg(
    '@react-native/normalize-colors',
    reactNative,
  ),
  '@react-native/js-polyfills': resolvePkg(
    '@react-native/js-polyfills',
    reactNative,
  ),
  '@react-native/assets-registry': resolvePkg(
    '@react-native/assets-registry',
    reactNative,
  ),
});

const siblingNodeModules = path.resolve(
  monorepoRoot,
  'apps/new-architecture/node_modules',
);
const existingBlockList = config.resolver.blockList;
config.resolver.blockList = [
  ...(Array.isArray(existingBlockList)
    ? existingBlockList
    : existingBlockList
      ? [existingBlockList]
      : []),
  new RegExp(`^${escapeRegex(siblingNodeModules)}[/\\\\].*`),
];

module.exports = config;
