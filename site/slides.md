# Cracktro slide list

Ordered slides of this deck, linked by stable Id (`#<id>`), never by position. Format: one `###` section
`<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords, Captions.
Band headers are generated from `BANDS` in deck.js; list them too, with a Summary starting `Band header (<band>):`.

### Aspire {#title}

#### Summary

Aspire composes distributed apps in code, turning a long setup README into one command.

#### Keywords

Aspire, aspire.dev, distributed apps, code-first, AppHost, introduction, developer experience, Aspire logo

#### Captions

- What if your whole app started with one command?
- Aspire composes distributed apps in code.

### The toil {#the-toil}

#### Summary

Band header (The toil): one new developer's first week of long READMEs, familiar local errors, hardcoded ports, scattered logs and compose files that drift apart.

#### Keywords

toil, setup, onboarding, scripts, ports, README, docker compose, YAML, local development, errors, logs

#### Captions

- Where does local setup hurt?
- One new teammate, one long first week.

### Day one ends at step 14 {#readme-step-14}

#### Notes

illustrative

#### Summary

A new developer's first day disappears into a setup README that grew with every service, and the steps that stall them are secrets, ports and waiting for databases.

#### Keywords

README, onboarding, new hire, first day, setup steps, developer experience, documentation rot, local environment, spotlight

#### Captions

- Day one. The new teammate opens the README.
- By lunch, they're still on step 14.

### Then come the errors {#these-errors}

#### Summary

Port clashes, startup ordering, missing secrets, unmigrated databases, CORS, local certificates and image architecture are wiring and environment problems, not code problems.

#### Keywords

EADDRINUSE, port already allocated, ECONNREFUSED, missing environment variable, migrations, CORS, ERR_CERT_AUTHORITY_INVALID, HTTPS dev certificate, arm64, works on my machine, local development errors, spotlight

#### Captions

- Then come the errors: ports, ordering, secrets, CORS and certificates.
- None of them are your code. They are the setup around it.

### One port lives in four files {#port-5432}

#### Notes

illustrative

#### Summary

A hardcoded port copied into env files, compose, app settings and scripts breaks as soon as someone moves it and one copy misses the change.

#### Keywords

hardcoded ports, port conflicts, configuration drift, .env, appsettings, docker compose, connection string, 5433, parallel branches

#### Captions

- Someone moves Postgres to 5433.
- Four files hold that port. Two never hear about it.

### The bug is in one of five terminals {#five-terminals}

#### Notes

illustrative

#### Summary

Without correlated telemetry, one failed request leaves evidence across every process's terminal and developers match lines by eye.

#### Keywords

logs, terminals, debugging, correlation, distributed tracing, observability, local development, scattered logs, bug hunt

#### Captions

- A checkout fails. The answer is in one of five terminals.
- Nothing connects them, so you scroll, grep and guess.

### Three files describe one app {#three-files}

#### Notes

illustrative

#### Summary

Compose files, start scripts and READMEs each hold part of the topology, disagree about the details, and none can run the whole app.

#### Keywords

source of truth, docker compose, start script, README, topology, drift, readiness, sleep, Redis version

#### Captions

- Which Redis do we run? Three files, three answers.
- None of them is the source of truth.

### One AppHost {#one-apphost}

#### Summary

Band header (One AppHost): the whole app, its services and their dependencies described in code.

#### Keywords

AppHost, app model, code-first, resources, references, orchestration

#### Captions

- What replaces the scripts and the YAML?
- One AppHost, written in code.

### The whole app fits on one screen {#apphost}

#### Summary

One AppHost declares a Redis cache, a Node.js API and a Vite frontend with their references in about fifteen lines, and the same model reads the same way in TypeScript (apphost.mts), C# (apphost.cs) and Go (apphost.go).

#### Keywords

AppHost, apphost.mts, apphost.cs, apphost.go, TypeScript, C#, Go, Golang, polyglot, createBuilder, DistributedApplication, addRedis, addNodeApp, addViteApp, withReference, waitFor, HttpEndpointEnv, TypeScript logo, C# logo, Go logo, language icons

#### Captions

- What does an AppHost look like?
- A cache, an API and a frontend, wired in about fifteen lines.
- Prefer C# or Go? Same model, line for line.

### WithReference writes the config for you {#with-reference}

#### Summary

References inject connection strings, URIs, endpoints and ports as environment variables, so nothing is hardcoded.

#### Keywords

WithReference, environment variables, connection strings, API_HTTP, endpoint variables, service discovery, endpoints, ports, configuration injection

#### Captions

- How does the API find the cache?
- WithReference injects the connection as environment variables.
- Ports are assigned at run time, so checkouts don't collide.

### WaitFor ends the startup race {#wait-for}

#### Summary

WaitFor starts each service once its dependencies pass their health checks, or are Running when none are configured, replacing sleeps in start scripts.

#### Keywords

WaitFor, startup order, health checks, readiness, dependencies, race condition, sleep

#### Captions

- How do services start in the right order?
- WaitFor gates each one on its dependencies' health.

### Start order is a local dev convenience {#wait-resilience}

#### Summary

WaitFor is a startup gate, not runtime protection: restarts, failovers and network blips need resilience policies in the app, such as the standard resilience handler for C# `HttpClient` and policies in Node.js and data clients, with bounded retries for idempotent calls.

#### Keywords

WaitFor, resilience, retries, timeouts, circuit breaker, standard resilience handler, ServiceDefaults, service defaults, transient faults, restarts, failover, startup order, startup gate, HttpClient, Node.js, idempotency, retry budget, deployment

#### Captions

- WaitFor is a startup gate for local dev.
- When a dependency blips at runtime, your app's resilience policies take over.

### Bring the stack you already run {#polyglot}

#### Summary

An AppHost runs apps in many languages, any container image and plain executables as resources.

#### Keywords

polyglot, C#, TypeScript, JavaScript, Python, Java, Go, Rust, containers, executables, Dockerfile, language logos

#### Captions

- What can an AppHost run?
- Apps in many languages, containers and executables.

### aspire run {#aspire-run}

#### Summary

Band header (aspire run): one command starts the app and opens a dashboard with every signal.

#### Keywords

aspire run, CLI, dashboard, OpenTelemetry, logs, traces, metrics

#### Captions

- What happens when you run it?
- One command, one dashboard, every signal.

### One command starts everything {#one-command}

#### Notes

illustrative

#### Summary

aspire run builds the AppHost, starts every container and process, and prints the dashboard link.

#### Keywords

aspire run, CLI, startup, containers, processes, dashboard link, Ctrl+C

#### Captions

- How many terminals do you need?
- One. aspire run starts everything.

### The dashboard opens with the app {#dashboard}

#### Notes

illustrative

#### Summary

The dashboard lists every resource with its state and endpoints, and links to logs, traces and metrics.

#### Keywords

dashboard, resources, state, endpoints, console logs, structured logs, traces, metrics, OpenTelemetry, OTLP

#### Captions

- Is everything healthy, and where is it listening?
- The dashboard shows every resource and endpoint.

### One request, every hop {#traces}

#### Notes

illustrative

#### Summary

Distributed traces follow one request across services and the cache from the first local run.

#### Keywords

distributed tracing, traces, spans, waterfall, OpenTelemetry, latency, debugging

#### Captions

- Where did the time go?
- A trace follows one request across every service.

### The dashboard runs on its own {#dashboard-standalone}

#### Notes

#### Summary

The Aspire dashboard is a standalone OpenTelemetry collector and viewer: start it with aspire dashboard run or the mcr.microsoft.com/aspire/dashboard image, point any OTLP exporter at it, and get traces, metrics, structured logs and GenAI calls without an AppHost.

#### Keywords

standalone dashboard, OTLP, OpenTelemetry collector, mcr.microsoft.com/aspire/dashboard, docker run, aspire dashboard run, OTEL_EXPORTER_OTLP_ENDPOINT, GenAI visualizer, traces, metrics, structured logs, ports 18888 4317 4318, docker compose

#### Captions

- The dashboard runs on its own: one command or one container image.
- Point any OpenTelemetry exporter at it and get traces, metrics, logs and GenAI calls.

### Start it, wait for it, ask about it {#cli-loop}

#### Summary

The CLI starts the AppHost in the background, waits for health and queries resources, logs and traces for people, CI and agents.

#### Keywords

aspire start, aspire wait, aspire describe, aspire logs, aspire otel, aspire stop, CLI, JSON output, CI, automation

#### Captions

- Can scripts and CI use this too?
- Start, wait, describe, logs and traces, all from the CLI.

### F5 in your editor, status in the tray {#tooling}

#### Summary

The Aspire extension for VS Code runs and debugs the whole AppHost with F5 and registers the Aspire MCP server for agents, and aspire tray shows running AppHosts from the system tray, all on the same CLI.

#### Keywords

VS Code, Visual Studio Code, Aspire extension, F5, debugging, command palette, aspire tray, system tray, preview, Copilot tools, MCP, Model Context Protocol, Aspire MCP server, aspire agent mcp, keycap

#### Captions

- Do I have to live in the terminal?
- F5 in VS Code, and the tray shows what's running.

### Every AppHost, one click away {#tray}

#### Summary

aspire tray start, a preview, puts an Aspire status icon in the system tray or menu bar and opens a panel of running, pinned and recent AppHosts, with Open dashboard, Stop, Start and per-AppHost actions such as Open in, Show in File Explorer, Copy path and Pin.

#### Keywords

aspire tray, aspire tray start, tray, system tray, menu bar, taskbar, status icon, preview, AppHost, running, pinned, recent, health, open dashboard, stop, start, Open in, Show in File Explorer, Show in Finder, Copy path, Pin

#### Captions

- Run aspire tray start once, and a status dot sits next to your clock.
- Open it to see every AppHost: running, pinned and recent.
- From any row, open the dashboard, stop it, or jump straight to the code.

### Integrations {#integrations}

#### Summary

Band header (Integrations): databases, brokers, AI services and clouds added in a line of code.

#### Keywords

integrations, hosting integrations, aspire add, databases, messaging, cloud

#### Captions

- How do I add a database?
- Integrations, one line at a time.

### Add a dependency in one line {#aspire-add}

#### Summary

aspire add installs an integration, and a few AppHost lines add Postgres with defaults, wiring and a data volume.

#### Keywords

aspire add, PostgreSQL, AddPostgres, AddDatabase, WithDataVolume, hosting integration, health check

#### Captions

- How much work is a new database?
- aspire add, then one line in the AppHost.

### Integrations cover the usual suspects {#integration-catalog}

#### Summary

The integration catalog spans data stores, messaging, AI services and platforms, shown as a scrolling logo wall, with containers and executables as a fallback.

#### Keywords

integration catalog, logo wall, PostgreSQL, Redis, MongoDB, MySQL, Oracle, Qdrant, Milvus, SQLite, RabbitMQ, Kafka, NATS, OpenAI, Ollama, Keycloak, Dapr, MinIO, Docker, Podman, Kubernetes, AWS, Python, Node.js, Vite, Go, .NET, Java, Rust, Nuxt, aspire integration search

#### Captions

- Is my stack covered?
- Data, messaging, AI and platform integrations, plus any container.

### Or connect to what already exists {#external-services}

#### Summary

External services, connection strings and parameters bring shared databases and existing APIs into the model, wired with withReference like any other resource.

#### Keywords

addExternalService, AddExternalService, addConnectionString, AddConnectionString, addParameter, parameters, secrets, existing resources, run as existing, publish as existing, Azure, withReference, service discovery

#### Captions

- What about the database we already share?
- Point the model at it, and reference it by name.

### Agents {#agents}

#### Summary

Band header (Agents): coding agents get the same architecture, runtime and telemetry context developers have.

#### Keywords

agents, AI coding agents, Copilot, Claude Code, MCP, skills, context

#### Captions

- What about coding agents?
- Give them the context you have.

### Your agent sees what you see {#agent-context}

#### Summary

Aspire gives coding agents the AppHost architecture, live resource state and telemetry evidence.

#### Keywords

coding agents, context, AppHost, runtime, telemetry, aspire describe, aspire otel, GitHub Copilot, GitHub mark, Claude Code, OpenCode, OpenCode logo, VS Code, MCP

#### Captions

- What does an agent need to fix a bug?
- Architecture, live state and the failing trace.

### aspire agent init wires it up {#agent-init}

#### Summary

aspire agent init enables the Aspire plugin and workflow skills for your agents, with optional MCP.

#### Keywords

aspire agent init, skills, plugin, MCP, GitHub Copilot, Claude Code, setup

#### Captions

- How do I set up my agent?
- Run aspire agent init and pick your agents.

### Every skill runs on the aspire CLI {#agent-cli}

#### Summary

Aspire's agent skills and MCP server sit on the aspire CLI, which reports live app state and queries aspire.dev docs and API reference at the moment of use.

#### Keywords

aspire CLI, agent skills, MCP, aspire agent mcp, aspire docs search, aspire docs get, aspire api search, aspire api get, live documentation, API reference, aspire describe, aspire otel, aspire logs, aspire wait, GitHub Copilot, Claude Code, OpenCode

#### Captions

- What do the skills actually run?
- The aspire CLI, against your app and the live docs.

### Your agent gets the controls you have {#editor-tools}

#### Summary

The Aspire extension for VS Code gives agents nine language model tools for the AppHost lifecycle, debugging and diagnostics, and registers the Aspire MCP server (aspire agent mcp) for resources, logs, traces and docs.

#### Keywords

VS Code, Aspire extension, languageModelTools, language model tools, MCP, Model Context Protocol, aspire agent mcp, aspire-mcp-server, aspire_apphost_start, aspire_apphost_stop, aspire_resource_debug, aspire_list_debug_sessions, aspire_debug_session_status, aspire_hot_reload_status, aspire_explain_launch_failure, aspire_open_output, aspire_open_dashboard, list_apphosts, select_apphost, wait_for_resources, execute_resource_command, list_resources, doctor, refresh_tools, list_console_logs, list_structured_logs, list_traces, list_trace_structured_logs, list_integrations, list_docs, search_docs, get_doc, GitHub Copilot, agent mode

#### Captions

- What can an agent do inside the editor?
- Start, debug and inspect the app with the same tools you use.

### AI loops all the way down {#ai-loops}

#### Summary

One CLI, three loops around your AppHost: an agent builds with aspire start, aspire logs and aspire otel traces; learns today's APIs with aspire docs search and aspire api search; and ships with aspire publish, aspire deploy and aspire describe. It drives the same commands you use.

#### Keywords

AI loops, agent loop, coding agent, build, docs, ship, AppHost, aspire CLI, aspire start, aspire logs, aspire otel traces, telemetry, aspire docs search, aspire api search, aspire publish, aspire deploy, aspire describe, aspire.dev, feedback loop

#### Captions

- Your agent runs three loops on the CLI you already use.
- It builds, learns and ships with the same commands you use.

### Deploy {#deploy}

#### Summary

Band header (Deploy): the same AppHost model drives deployment all the way to production.

#### Keywords

deploy, publish, production, Docker Compose, Kubernetes, Azure

#### Captions

- Does this stop at my laptop?
- The same model goes to production.

### Publish artifacts or deploy directly {#publish-or-deploy}

#### Summary

aspire publish writes deployment artifacts with parameter placeholders, and aspire deploy resolves and applies them.

#### Keywords

aspire publish, aspire deploy, artifacts, Docker Compose, Kubernetes manifests, Bicep, parameters, state caching, pipeline

#### Captions

- Artifacts or a direct deploy?
- Publish for your pipeline, deploy to apply it.

### Same model, any target {#deploy-targets}

#### Summary

Adding a Docker Compose, Kubernetes, Azure Container Apps or AWS CDK environment sends the same resources to that target; AWS support comes from the AWS-maintained integration and is in preview.

#### Keywords

deployment targets, AddDockerComposeEnvironment, AddKubernetesEnvironment, AddAzureContainerAppEnvironment, Docker Compose, Kubernetes, Azure Container Apps, Helm, Docker, Azure, AWS, AddAWSCDKEnvironment, AWS CDK, CloudFormation, Aspire.Hosting.AWS, preview

#### Captions

- Where can it deploy?
- Docker Compose, Kubernetes or Azure, from one model.

### aspire.dev {#aspire-dev}

#### Summary

Band header (aspire.dev): what goes away, how to install and where to learn next.

#### Keywords

aspire.dev, docs, getting started, install, next steps

#### Captions

- Where do I start?
- aspire.dev.

### What goes away {#before-after}

#### Summary

Five startup chores go into one AppHost and come out as their replacements: one command, injected ports, startup gated on health checks or Running, one source of truth and one dashboard.

#### Keywords

before and after, recap, README, ports, WaitFor, source of truth, dashboard

#### Captions

- What changes for your team?
- The README, the ports and the sleeps go away.

### Two minutes to your first app {#install}

#### Summary

Install the Aspire CLI with one line, from the install script or WinGet, Homebrew, npm, a dotnet tool, mise or Nix, create a starter app with aspire new or add Aspire with aspire init, then run it.

#### Keywords

install, Aspire CLI, install.ps1, install.sh, WinGet, winget install Microsoft.Aspire, Homebrew, brew install --cask, npm, @microsoft/aspire-cli, dotnet tool install, Aspire.Cli, mise, mise use -g aspire, Nix, nix flake, nix profile add, package managers, aspire new, aspire-starter, aspire-ts-starter, aspire-py-starter, aspire init

#### Captions

- How do I try it?
- Install the CLI, run aspire new, then aspire run.

### aspire.dev is the map {#learning-path}

#### Summary

aspire.dev guides the next steps: a first app, integrations, the dashboard and deployment, also searchable from the CLI.

#### Keywords

aspire.dev, documentation, first app, integrations, dashboard, deployment, aspire docs search

#### Captions

- Where do I learn more?
- aspire.dev, from first app to deployment.

### Go compose {#finale}

#### Summary

Aspire is free and open source; find docs at aspire.dev, source on GitHub and the community on Discord.

#### Keywords

thanks, aspire.dev, GitHub, microsoft/aspire, Discord, community, open source

#### Captions

- Where do I go next?
- aspire.dev, GitHub and Discord. Thank you.
