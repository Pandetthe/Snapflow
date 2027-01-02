# Contributing

The [readme](README.md#run-it-locally) explains how to start the app. The gateway serves the web client at
`/` and the API under `/api`. In development the API also has an OpenAPI document and a Scalar reference.

Turn on the pre-commit hook once per clone. It formats the staged `.cs` files:

```sh
git config core.hooksPath .git-hooks
```

Run the checks before you open a pull request:

```sh
scripts/check.sh           # everything
scripts/check.sh server    # build, format and tests
scripts/check.sh web       # lint, types and unit tests
```

The integration tests need Docker or Podman and are skipped without it.

## Code

| Folder | Purpose |
|---|---|
| `server/` | ASP.NET Core API |
| `web/` | SvelteKit web client |
| `deployment/AppHost` | Aspire host that starts everything in development |

The server uses clean architecture with CQRS, and architecture tests enforce it. `server/templates/` has
`dotnet new` templates for new features. Warnings break the build.

Format C# with `dotnet format ./server/Snapflow.slnx` and the web client with
`npm run format --prefix web`.

## Pull requests

- Open them against `main`.
- Use [Conventional Commits](https://www.conventionalcommits.org/), such as `fix(web): ...`. Release notes
  are built from them.
- Do not change the version. The **Publish** workflow sets it.
