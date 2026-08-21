# Campus Feedback Portal

A vulnerable Node.js web application created for IU course `DLBCSEEDSO01_E`,
Task 1.2.

> [!WARNING]
> This vulnerable application was created for IU Task 1.2. Run it only on
> localhost or in an authorized, isolated environment. Do not deploy it
> publicly, use real personal data, or add real credentials.

## Architecture

The [application architecture diagram](docs/architecture.md) shows the main
components and connections.

## Requirements

- Node.js 20 or newer
- npm
- Docker with Docker Compose

## Run Locally

```bash
npm install
npm start
```

Open `http://127.0.0.1:3000`. The server binds to localhost by default.

Run the functional test suite with:

```bash
npm test
```

## Run with Docker

Build and start the application with Docker Compose:

```bash
docker compose up --build
```

Open `http://127.0.0.1:3000`. The port is exposed only to the local machine.
Stop the application with `Ctrl+C`.

Use the same command whenever you want to run the application again. Compose
reuses or recreates its container as needed, so you do not need to delete it
manually. To remove the stopped container and network explicitly, run:

```bash
docker compose down
```

Do not publish the application on `0.0.0.0` or deploy it to a public
environment.

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Application overview |
| `/feedback` | View and submit temporary fictional feedback |
| `/search` | Search feedback records |
| `/lab/files` | Read a local laboratory fixture |
| `/lab/diagnostics` | Run a local connectivity check |

## Data Handling

Feedback exists only in application memory and resets whenever the process
stops. Do not enter personal, confidential, or identifying information.

## License and Assessment Notice

This repository is university project work. The IU examination task text is
not reproduced here. Refer to the original course materials through the
authorized university platform.
