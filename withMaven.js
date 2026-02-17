const { withProjectBuildGradle } = require('@expo/config-plugins');

module.exports = (config, { url }) => {
  return withProjectBuildGradle(config, (config) => {
    if (config.modResults.contents.includes(url)) return config;
    
    // Inject the maven repo into the allprojects block
    config.modResults.contents = config.modResults.contents.replace(
      /allprojects\s*\{\s*repositories\s*\{/,
      `allprojects {
    repositories {
        maven { url "${url}" }`
    );
    return config;
  });
};