import { Command } from "commander";
import {
  printRepoDir,
  runDumpCommand,
  runListCommand,
  runSearchCommand,
  runUpdateCommand
} from "../commands/index.js";
import { version } from "../utils/index.js";

export const program = new Command();

function attachAsyncCommand(
  command: Command,
  action: () => Promise<void>
): Command {
  return command.action(async () => {
    await action();
  });
}

program
  .name("npm start")
  .usage("[options] [command]")
  .description(
    "Gignore is a Cli tool for easily accessing gitignore boilerplates"
  );

attachAsyncCommand(
  program
    .command("root")
    .description("Show the directory where gignore stores its boilerplates"),
  printRepoDir
);
attachAsyncCommand(
  program.command("list").description("List available boilerplates"),
  runListCommand
);

program
  .command("search")
  .description("Search for boilerplates")
  .argument("<term>")
  .action(async (term: string) => {
    await runSearchCommand(term);
  });

program
  .command("dump")
  .description("Dump one or more named boilerplates")
  .argument("<boilerplates...>")
  .action(async (boilerplates: string[]) => {
    await runDumpCommand(boilerplates);
  });

attachAsyncCommand(
  program
    .command("update")
    .description("Update the gitignore boilerplate repository"),
  runUpdateCommand
);

program
  .command("version")
  .description("Show the current version number of gignore")
  .action(() => {
    console.log(`${version}\n`);
  });
