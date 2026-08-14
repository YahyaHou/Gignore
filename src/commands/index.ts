import fs from "node:fs/promises";
import path from "node:path";
import {
  listBoilerplates,
  printBoilerplate,
  repoDir,
  updateBoilerplates
} from "../repo/index.js";
import { printInColumns } from "../helpers/index.js";

export async function printRepoDir() {
  process.stdout.write(`${repoDir()}\n`);
}

export async function runListCommand() {
  const boilerplates = await listBoilerplates();

  if (process.stdout.isTTY) {
    printInColumns(boilerplates, process.stdout.columns ?? 80);
    return;
  }

  for (const item of boilerplates) {
    process.stdout.write(`${item}\n`);
  }
}

async function searchBoilerplates(rootDir: string, term: string): Promise<string[]> {
  const entries = await fs.readdir(rootDir, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));

  const result: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await searchBoilerplates(fullPath, term)));
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith(".gitignore")) {
      continue;
    }

    const baseName = path.basename(entry.name, ".gitignore");
    if (baseName.toLowerCase().includes(term.toLowerCase())) {
      result.push(baseName);
    }
  }

  return result;
}

export async function runSearchCommand(term: string) {
  const rootDir = repoDir();

  for (const match of await searchBoilerplates(rootDir, term)) {
    process.stdout.write(`${match}\n`);
  }
}

export async function runDumpCommand(boilerplates: string[]) {
  for (const boilerplate of boilerplates) {
    await printBoilerplate(boilerplate);
  }
}

export async function runUpdateCommand() {
  const message = await updateBoilerplates();
  process.stdout.write(`${message}\n`);
}
