// Rename to jest.config.cjs after adapting to the installed Expo SDK.
module.exports = {
  preset: "jest-expo",
  testMatch: ["**/?(*.)+(test|spec).[jt]s?(x)"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/", "/.expo/", "/e2e/"],
  clearMocks: true
};
