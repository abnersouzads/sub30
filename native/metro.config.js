// Deixa o Metro importar ../src/core.js, o núcleo compartilhado com o PWA.
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const config = getDefaultConfig(__dirname);
config.watchFolders = [...(config.watchFolders || []), path.resolve(__dirname, '../src')];
module.exports = config;
