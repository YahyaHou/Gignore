# Gignore

`Gignore` is a Node.js + TypeScript Cli tool for quickly accessing `.gitignore` boilerplates.

It works by cloning the boilerplate repo into the user cache directory on first use, then reusing that local copy for commands like `list`, `search`, `dump`, and `update`.

## How it works

- `root` prints the local cache directory used for boilerplates.
- `list` shows all available boilerplate names.
- `search <term>` finds boilerplates whose names contain the given term.
- `dump <boilerplates...>` prints one or more boilerplate files to standard output.
- `update` refreshes the cached boilerplate repository from upstream.
- `version` prints the current version number of the app.

The app uses the built-in Node `fs`, `path`, and `os` modules for file and cache handling, `commander` for the CLI, `simple-git` for repository syncing, and `string-width` for better terminal column formatting.

## Arguments

### `root`

No arguments.

### `list`

No arguments.

### `search <term>`

- `<term>`: required search string used to match boilerplate names case-insensitively.

### `dump <boilerplates...>`

- `<boilerplates...>`: one or more boilerplate names, such as `Node` or `Python` or `Swift`...

### `update`

No arguments.

### `version`

No arguments.

## Examples

Print the cache directory:

```bash
npm start root
```

List available boilerplates:

```bash
npm start list
```

Search for matching boilerplates:

```bash
npm start search Node

npm start search Swift

npm start search Python

```

Dump one boilerplate to the terminal:

```bash
npm start dump Python
```

Dump multiple boilerplates:

```bash
npm start dump Swift Xcode
```

Append boilerplates to a `.gitignore` file:

```bash
npm start dump Node >> .gitignore
```

Update the cached upstream repository:

```bash
npm start update
```

Show the current version:

```bash
npm start version
```

## MIT License

MIT License

This project is licensed under the MIT Lisence.
