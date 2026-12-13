// app/version.ts
import pkg from "../package.json";

export const APP_VERSION = pkg.version;
export const APP_BUILD_TIME = new Date().toISOString();
