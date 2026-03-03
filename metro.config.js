const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;

const config = getDefaultConfig(projectRoot);

// Map `@/...` imports to the project root so files can use `@/path/to/file`.
config.resolver.extraNodeModules = {
  '@': path.resolve(projectRoot),
  ...config.resolver.extraNodeModules,
};

// Include the project root in watchFolders so Metro sees changes across workspace.
config.watchFolders = config.watchFolders || [];
config.watchFolders.push(path.resolve(projectRoot));

module.exports = config;
