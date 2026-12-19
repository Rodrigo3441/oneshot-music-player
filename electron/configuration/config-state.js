let configPath;

function setConfigPath(filePath) {
    configPath = filePath;
}

function getConfigPath() {
    return configPath;
}

module.exports = {
    setConfigPath,
    getConfigPath
};