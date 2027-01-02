[![License](https://img.shields.io/github/license/Pandetthe/snapflow?label=License&color=%230b0&style=flat-square)](https://github.com/Pandetthe/snapflow/blob/main/LICENSE)
[![Release](https://img.shields.io/github/v/release/Pandetthe/snapflow?label=Release&style=flat-square&color=blue)](https://github.com/Pandetthe/snapflow/releases)
[![Build & Test](https://img.shields.io/github/actions/workflow/status/Pandetthe/snapflow/build-and-test.yml?label=Build%20%26%20Test&style=flat-square&logo=githubactions)](https://github.com/Pandetthe/snapflow/actions/workflows/build-and-test.yml)
[![Security Scan](https://img.shields.io/github/actions/workflow/status/Pandetthe/snapflow/security.yml?label=Security%20Scan&style=flat-square&logo=githubactions)](https://github.com/Pandetthe/snapflow/actions/workflows/security.yml)

# Snapflow

Free and open source kanban board for teams. Work is organized in swimlanes, lists and cards, and
everyone viewing a board sees changes live.

> [!WARNING]
> Snapflow is under construction and not ready for production. Features are incomplete, and the database
> schema and the API change without notice. An older version that runs on its own is on the
> [proof-of-concept branch](https://github.com/Pandetthe/snapflow/tree/proof-of-concept).

<p align="center">
  <img src="docs/images/03-public-board.jpg" alt="Swimlanes, lists, cards and tags" width="49%">
  <img src="docs/images/04-card-details.jpg" alt="Card details" width="49%">
  <img src="docs/images/02-dashboard.jpg" alt="Dashboard" width="49%">
  <img src="docs/images/05-private-board.jpg" alt="A private board" width="49%">
  <img src="docs/images/01-landing-public-boards.jpg" alt="Landing page, signed out" width="49%">
  <img src="docs/images/06-board-visibility-and-team.jpg" alt="Visibility and team roles" width="49%">
</p>

## Run it locally

Requires the .NET SDK from [`global.json`](global.json), Node 24 and Docker or Podman.

```sh
npm ci --prefix web
dotnet run --project deployment/AppHost/AppHost.csproj
```

Open the gateway address from the Aspire dashboard.

## Contribute

- [Report a bug](https://github.com/Pandetthe/snapflow/issues/new?template=bug_report.yml), [request a feature](https://github.com/Pandetthe/snapflow/issues/new?template=feature_request.yml) or
  [ask for a translation](https://github.com/Pandetthe/snapflow/issues/new?template=translation.yml).
- Ask questions in [Discussions](https://github.com/Pandetthe/snapflow/discussions).
- Pull requests are welcome, see the [contributing guide](CONTRIBUTING.md).
- Report security problems [in private](SECURITY.md).
