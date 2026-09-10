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
config.resolver.disableHierarchicalLookup = true;
const reactNative = resolvePkg('react-native');
const extraNodeModules = {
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
};
forcePackages(config, extraNodeModules);

const existingBlockList = config.resolver.blockList;
config.resolver.blockList = [
  ...(Array.isArray(existingBlockList)
    ? existingBlockList
    : existingBlockList
      ? [existingBlockList]
      : []),
  new RegExp(
    `^${escapeRegex(path.resolve(monorepoRoot, 'apps/legacy/node_modules'))}[/\\\\].*`,
  ),
  // Hoisted RN 0.75 copies. Nested 0.83 copies live under react-native/node_modules
  // and do not match these prefixes.
  new RegExp(
    `^${escapeRegex(path.resolve(monorepoRoot, 'node_modules/react-devtools-core'))}[/\\\\]`,
  ),
  new RegExp(
    `^${escapeRegex(path.resolve(monorepoRoot, 'node_modules/scheduler'))}[/\\\\]`,
  ),
];

module.exports = config;
