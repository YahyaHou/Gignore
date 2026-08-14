import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";
import { PackageJson } from "../types/index.js";
import { PLATFORM } from "../constants/index.js";

export function userCacheDir() {
  if (PLATFORM === "win32") {
    const localAppData = process.env.LOCALAPPDATA;
    if (localAppData) {
      return localAppData;
    }
    return path.join(os.homedir(), "AppData", "Local");
  }

  if (PLATFORM === "darwin") {
    return path.join(os.homedir(), "Library", "Caches");
  }

  const xdgCacheHome = process.env.XDG_CACHE_HOME;
  if (xdgCacheHome) {
    return xdgCacheHome;
  }

  return path.join(os.homedir(), ".cache");
}

const packageJson = (await fs.readFile(
  new URL("../../package.json", import.meta.url),
  "utf8"
)) as string;
const parsedPackageJson = JSON.parse(packageJson) as PackageJson;

export const version = parsedPackageJson.version ?? "1.0.0";

export function compareNames(a: string, b: string) {
  return a.localeCompare(b);
}
