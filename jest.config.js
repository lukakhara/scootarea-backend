// jest.config.js
import { createDefaultEsmPreset } from "ts-jest";

/** @type {import("jest").Config} **/
export default {
  testEnvironment: "node",
  ...createDefaultEsmPreset(),
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};