# Cracktro slide list

Ordered slides of this deck, linked by stable Id (`#<id>`), never by position. Format: one `###` section
`<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords, Captions,
Visualization. Band headers are generated from `BANDS` in deck.js; list them too, with a Summary starting
`Band header (<band>):`.

Deck story: Ducky, a new teammate, loses a first week to setup toil (Monday's README and errors, Tuesday's port,
Wednesday's failed checkout for order 8812, Friday's three files). Later bands pay those days off: WithReference
answers Tuesday, the checkout trace replays Wednesday, an agent fixes order 8812 on Thursday, deploy targets generate
Friday's compose file, and next Monday Ducky onboards the next teammate with a three-step README. Captions follow
four beats (hook, detail, the skeptic's question, the payoff); a slide's last caption sets up the next slide in its band.

### Aspire {#title}

#### Summary

Aspire composes distributed apps in code, turning a long setup README into one command.

#### Keywords

Aspire, aspire.dev, distributed apps, code-first, AppHost, introduction, developer experience, Aspire logo

#### Captions

- Think back to your first day on your current project.
- How long did it take before the app ran on your machine?
- What if the whole thing started with one command?
- That's Aspire: your distributed app, composed in code.

#### Visualization

slide-type: title
narrative-pattern: contextualization
techniques: illustration
composition: single
animation: ambient

### The toil {#the-toil}

#### Summary

Band header (The toil): one new developer's first week of long READMEs, familiar local errors, hardcoded ports, scattered logs and compose files that drift apart.

#### Keywords

toil, setup, onboarding, scripts, ports, README, docker compose, YAML, local development, errors, logs, Ducky

#### Captions

- Meet Ducky. Ducky joined the team this morning.
- This is Ducky's first week, one day at a time.

### Day one ends at step 14 {#readme-step-14}

#### Notes

illustrative

#### Summary

Ducky's first day disappears into a setup README that grew with every service, and the steps that stall them are secrets, ports and waiting for databases.

#### Keywords

README, onboarding, new hire, first day, setup steps, developer experience, documentation rot, local environment, spotlight, Ducky, week ribbon

#### Captions

- Monday, 9:00. Ducky clones the repo and opens the README.
- Fourteen steps: three terminals, a secret passed by hand, a port you edit in three files.
- Surely a careful person gets through it by lunch?
- By lunch, Ducky is still on step 14, asking in chat why nothing loads. The afternoon brings errors.

#### Visualization

slide-type: concept
narrative-pattern: accumulation, reveal
techniques: table, data-comic
composition: single
animation: progressive-reveal
devices: highlight, annotation

### Then come the errors {#these-errors}

#### Summary

Port clashes, startup ordering, missing secrets, unmigrated databases, CORS, local certificates and image architecture are wiring and environment problems, not code problems.

#### Keywords

EADDRINUSE, port already allocated, ECONNREFUSED, missing environment variable, migrations, CORS, ERR_CERT_AUTHORITY_INVALID, HTTPS dev certificate, arm64, works on my machine, local development errors, spotlight

#### Captions

- Monday afternoon. The errors arrive, and you've seen every one of them.
- Ports already taken, a database that wasn't ready, a secret that lives in someone's DMs.
- So is Ducky's code broken?
- Not one line of it. It's all wiring, and the worst of it is a single port number.

#### Visualization

slide-type: concept
narrative-pattern: accumulation
techniques: small-multiples
composition: panels
animation: progressive-reveal
devices: highlight

### One port lives in four files {#port-5432}

#### Notes

illustrative

#### Summary

A hardcoded port copied into env files, compose, app settings and scripts breaks as soon as someone moves it and one copy misses the change.

#### Keywords

hardcoded ports, port conflicts, configuration drift, .env, appsettings, docker compose, connection string, 5433, parallel branches

#### Captions

- Tuesday. Ducky moves Postgres to 5433 to run two branches side by side.
- That port is written down in four files: env, compose, app settings and a start script.
- Two of them get updated. Which two?
- Nobody knows until a request fails, and on Wednesday one does.

#### Visualization

slide-type: code
narrative-pattern: anomaly, reveal
techniques: code-listing, small-multiples
composition: panels
animation: progressive-reveal
devices: highlight

### The bug is in one of five terminals {#five-terminals}

#### Notes

illustrative

#### Summary

Without correlated telemetry, one failed request for order 8812 leaves evidence across every process's terminal and developers match lines by eye.

#### Keywords

logs, terminals, debugging, correlation, distributed tracing, observability, local development, scattered logs, bug hunt, order 8812, deadlock

#### Captions

- Wednesday, 16:00. Order 8812 fails at checkout in Ducky's first demo.
- The clues are real, but they're spread across five terminals with nothing tying them together.
- So which window do you read first?
- You scroll, grep and guess. Remember order 8812; we'll replay it. By Friday, even the description of the app disagrees with itself.

#### Visualization

slide-type: concept
narrative-pattern: anomaly
techniques: small-multiples
composition: panels
animation: progressive-reveal
devices: highlight

### Three files describe one app {#three-files}

#### Notes

illustrative

#### Summary

Compose files, start scripts and READMEs each hold part of the topology, disagree about the details, and none can run the whole app.

#### Keywords

source of truth, docker compose, start script, README, topology, drift, readiness, sleep, Redis version

#### Captions

- Friday. Ducky asks a simple question: which Redis do we run?
- Compose says 7, the README says 6, and the start script just sleeps for ten seconds.
- Isn't one of them the real answer?
- None of them is. What if one file were the source of truth, and could run the whole app?

#### Visualization

slide-type: concept
narrative-pattern: contrast
techniques: code-listing, small-multiples
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation

### One AppHost {#one-apphost}

#### Summary

Band header (One AppHost): the whole app, its services and their dependencies described in code.

#### Keywords

AppHost, app model, code-first, resources, references, orchestration

#### Captions

- Scripts, YAML and a README couldn't agree on Ducky's app.
- So describe it once, in code: one AppHost.

### The whole app fits on one screen {#apphost}

#### Summary

One AppHost declares a Redis cache, a Node.js API and a Vite frontend with their references in about fifteen lines, and the same model reads the same way in TypeScript (apphost.mts), C# (apphost.cs) and Go (apphost.go).

#### Keywords

AppHost, apphost.mts, apphost.cs, apphost.go, TypeScript, C#, Go, Golang, polyglot, createBuilder, DistributedApplication, addRedis, addNodeApp, addViteApp, withReference, waitFor, HttpEndpointEnv, TypeScript logo, C# logo, Go logo, language icons

#### Captions

- Here's the AppHost: a cache, an API and a frontend, in about fifteen lines.
- Each resource is one call, and the lines between them say who needs whom.
- Does my team have to switch languages for this?
- No. The same model reads line for line in C# and Go, and services keep their own languages. So how does the API find the cache?

#### Visualization

slide-type: code
narrative-pattern: overview-to-detail
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal, staged-transition
devices: highlight, annotation

### WithReference writes the config for you {#with-reference}

#### Summary

References inject connection strings, URIs, endpoints and ports as environment variables, so nothing is hardcoded; the flow calls back to Tuesday's port copied into four files.

#### Keywords

WithReference, environment variables, connection strings, API_HTTP, CACHE_URI, PORT, endpoint variables, service discovery, endpoints, ports, configuration injection, flow, callback

#### Captions

- Three resources in the AppHost, and not one port written down.
- withReference sends the cache's connection to the API as environment variables, and the API gets its own port at run time.
- Remember Tuesday's port in four files?
- Now it lives in none of them. Next question: who starts first?

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey, accumulation
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight, annotation, direct-labels
continuity: callback to #port-5432

### WaitFor ends the startup race {#wait-for}

#### Summary

WaitFor starts each service once its dependencies pass their health checks, or are Running when none are configured, replacing sleeps in start scripts.

#### Keywords

WaitFor, startup order, health checks, readiness, dependencies, race condition, sleep

#### Captions

- Friday's start script guessed with sleep 10. WaitFor doesn't guess.
- The API waits for the cache to report healthy; the frontend waits for the API.
- So my app is now resilient to its dependencies?
- Careful. This is a startup gate, and that's all it is.

#### Visualization

slide-type: diagram
analytical-intent: temporal
narrative-pattern: journey
techniques: swimlane, timeline
composition: single
animation: progressive-reveal, playhead
devices: direct-labels

### Start order is a local dev convenience {#wait-resilience}

#### Summary

WaitFor is a startup gate, not runtime protection: restarts, failovers and network blips need resilience policies in the app, such as the standard resilience handler for C# `HttpClient` and policies in Node.js and data clients, with bounded retries for idempotent calls.

#### Keywords

WaitFor, resilience, retries, timeouts, circuit breaker, standard resilience handler, ServiceDefaults, service defaults, transient faults, restarts, failover, startup order, startup gate, HttpClient, Node.js, idempotency, retry budget, deployment

#### Captions

- After startup, WaitFor steps aside.
- When the cache restarts mid-run, an API without retries fails; one with retries rides out the blip.
- So who handles failures while the app is running?
- Your app does, with resilience policies, in whatever languages you already run.

#### Visualization

slide-type: diagram
analytical-intent: temporal, comparison
narrative-pattern: contrast
techniques: swimlane, timeline
composition: juxtaposed
animation: progressive-reveal
devices: annotation, direct-labels
continuity: extends the #wait-for timeline past startup

### Bring the stack you already run {#polyglot}

#### Summary

An AppHost runs apps in many languages, any container image and plain executables as resources.

#### Keywords

polyglot, C#, TypeScript, JavaScript, Python, Java, Go, Rust, containers, executables, Dockerfile, language logos

#### Captions

- What can an AppHost actually run?
- Apps in seven languages, any container image, and plain executables.
- Even that odd binary nobody wants to touch?
- Even that one. It gets logs and a lifecycle like everything else.

#### Visualization

slide-type: concept
narrative-pattern: accumulation
techniques: small-multiples
composition: panels
animation: progressive-reveal
devices: pictograms

### aspire run {#aspire-run}

#### Summary

Band header (aspire run): one command starts the app and opens a dashboard with every signal.

#### Keywords

aspire run, CLI, dashboard, OpenTelemetry, logs, traces, metrics

#### Captions

- Ducky's week needed five terminals.
- Watch what one command does instead.

### One command starts everything {#one-command}

#### Notes

illustrative

#### Summary

aspire run builds the AppHost, starts the cache, then the API once the cache is healthy, then the frontend, and every resource streams telemetry to the dashboard.

#### Keywords

aspire run, CLI, startup, WaitFor, health, containers, processes, dashboard, OTLP, OpenTelemetry, flow, Ctrl+C

#### Captions

- One command. The AppHost builds, then starts what it declares.
- The cache goes healthy, the API starts, then the frontend. That's WaitFor, running.
- And the logs from all of it?
- Already streaming into the dashboard. Five terminals became one command. So what does the dashboard show?

#### Visualization

slide-type: diagram
analytical-intent: flow, temporal
narrative-pattern: journey, transformation
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight, direct-labels

### The dashboard opens with the app {#dashboard}

#### Notes

illustrative

#### Summary

The dashboard lists every resource with its state and endpoints, and links to logs, traces and metrics.

#### Keywords

dashboard, resources, state, endpoints, console logs, structured logs, traces, metrics, OpenTelemetry, OTLP

#### Captions

- The first question after starting any app: is it healthy, and where is it listening?
- Every resource, its state, its source and its endpoints, on one page.
- Didn't you need docker ps and three log windows for that?
- Not anymore. And the tabs up top go deeper, starting with traces.

#### Visualization

slide-type: diagram
narrative-pattern: overview-to-detail
techniques: table, illustration
composition: dashboard
animation: progressive-reveal
devices: highlight

### One request, every hop {#traces}

#### Notes

illustrative

#### Summary

Distributed traces follow one request across services and the cache from the first local run.

#### Keywords

distributed tracing, traces, spans, waterfall, OpenTelemetry, latency, debugging

#### Captions

- A trace follows one request across every process it touches.
- The frontend calls the API, the API checks the cache, misses and fetches the catalog.
- Where did the time go?
- Into the catalog fetch, visible the first time you run the app. Now replay Ducky's Wednesday.

#### Visualization

slide-type: data
analytical-intent: temporal, part-to-whole
narrative-pattern: overview-to-detail, reveal
techniques: waterfall, timeline
composition: dashboard
animation: progressive-reveal
devices: highlight, direct-labels

### Wednesday's bug, in one trace {#checkout-trace}

#### Notes

illustrative

#### Summary

A callback to the five-terminals slide: order 8812's failed checkout replayed as one distributed trace, whose id travels from the frontend through the api and worker into Postgres, where the deadlock is the one error span; Redis was never involved.

#### Keywords

callback, order 8812, distributed tracing, trace id, error span, deadlock, Postgres, worker, queue, correlation, OpenTelemetry, flow, Ducky, Wednesday

#### Captions

- Wednesday, 16:00, replayed. Order 8812's clues sat in four of five terminals.
- This time a trace id rides along: frontend, api, worker, and into Postgres.
- So where did it actually break?
- Right there, in red. One trace instead of five terminals. And you don't even need an AppHost for this view.

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey, reveal
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight, annotation, predict-reveal
continuity: callback to #five-terminals

### The dashboard runs on its own {#dashboard-standalone}

#### Summary

The Aspire dashboard is a standalone OpenTelemetry collector and viewer: start it with aspire dashboard run or the mcr.microsoft.com/aspire/dashboard image, point any OTLP exporter at it, and get traces, metrics, structured logs and GenAI calls without an AppHost.

#### Keywords

standalone dashboard, OTLP, OpenTelemetry collector, mcr.microsoft.com/aspire/dashboard, docker run, aspire dashboard run, OTEL_EXPORTER_OTLP_ENDPOINT, GenAI visualizer, traces, metrics, structured logs, ports 18888 4317 4318, docker compose

#### Captions

- Not ready for an AppHost? The dashboard runs on its own.
- One command or one container image, and any OpenTelemetry exporter lights it up.
- Even with our existing compose file?
- Keep it, and set one environment variable. The dashboard is for people, so what about scripts?

#### Visualization

slide-type: code
narrative-pattern: contextualization
techniques: code-listing, small-multiples
composition: juxtaposed
animation: progressive-reveal

### Start it, wait for it, ask about it {#cli-loop}

#### Summary

The CLI starts the AppHost in the background, waits for health and queries resources, logs and traces for people, CI and agents.

#### Keywords

aspire start, aspire wait, aspire describe, aspire logs, aspire otel, aspire stop, CLI, JSON output, CI, automation

#### Captions

- Scripts and CI need the same view, without a browser.
- aspire start runs the app in the background, aspire wait blocks until it's healthy, and describe, logs and otel answer questions.
- In JSON, for tools?
- In JSON. Remember these commands; an agent uses them later. But not everyone lives in a terminal.

#### Visualization

slide-type: code
narrative-pattern: journey
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal

### F5 in your editor, status in the tray {#tooling}

#### Summary

The Aspire extension for VS Code runs and debugs the whole AppHost with F5 and registers the Aspire MCP server for agents, and aspire tray shows running AppHosts from the system tray, all on the same CLI.

#### Keywords

VS Code, Visual Studio Code, Aspire extension, F5, debugging, command palette, aspire tray, system tray, preview, Copilot tools, MCP, Model Context Protocol, Aspire MCP server, aspire agent mcp, keycap

#### Captions

- Prefer your editor? Press F5.
- The VS Code extension runs and debugs the whole AppHost, and registers the Aspire MCP server.
- And when I have three AppHosts running across repos?
- That's what the tray is for.

#### Visualization

slide-type: concept
narrative-pattern: accumulation
techniques: small-multiples
composition: panels
animation: progressive-reveal

### Every AppHost, one click away {#tray}

#### Summary

aspire tray start, a preview, puts an Aspire status icon in the system tray or menu bar and opens a panel of running, pinned and recent AppHosts, with Open dashboard, Stop, Start and per-AppHost actions such as Open in, Show in File Explorer, Copy path and Pin.

#### Keywords

aspire tray, aspire tray start, tray, system tray, menu bar, taskbar, status icon, preview, AppHost, running, pinned, recent, health, open dashboard, stop, start, Open in, Show in File Explorer, Show in Finder, Copy path, Pin

#### Captions

- Run aspire tray start once, and a status dot sits next to your clock.
- Open it: every AppHost, running, pinned and recent.
- Which one has the dashboard I need?
- Any row opens its dashboard, stops it, or jumps straight to the code.

#### Visualization

slide-type: diagram
narrative-pattern: overview-to-detail
techniques: illustration
composition: single
animation: staged-transition
devices: highlight

### Integrations {#integrations}

#### Summary

Band header (Integrations): databases, brokers, AI services and clouds added in a line of code.

#### Keywords

integrations, hosting integrations, aspire add, databases, messaging, cloud

#### Captions

- Ducky's README spent four steps on Postgres and Redis.
- Integrations make each one a line of code.

### Add a dependency in one line {#aspire-add}

#### Summary

aspire add installs an integration, and a few AppHost lines add Postgres with defaults, wiring and a data volume.

#### Keywords

aspire add, PostgreSQL, AddPostgres, AddDatabase, WithDataVolume, hosting integration, health check

#### Captions

- aspire add postgresql, then three lines in the AppHost.
- The integration knows the image, the port and when Postgres is ready.
- And the connection string?
- It flows in by reference, exactly like the cache's. So which databases are covered?

#### Visualization

slide-type: code
narrative-pattern: accumulation
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal

### Integrations cover the usual suspects {#integration-catalog}

#### Summary

The integration catalog spans data stores, messaging, AI services and platforms, shown as a scrolling logo wall, with containers and executables as a fallback.

#### Keywords

integration catalog, logo wall, PostgreSQL, Redis, MongoDB, MySQL, Oracle, Qdrant, Milvus, SQLite, RabbitMQ, Kafka, NATS, OpenAI, Ollama, Keycloak, Dapr, MinIO, Docker, Podman, Kubernetes, AWS, Python, Node.js, Vite, Go, .NET, Java, Rust, Nuxt, aspire integration search

#### Captions

- Data, messaging, AI and platforms: a sample of the catalog.
- Search it on aspire.dev or with aspire integration search.
- What if mine isn't there?
- Any container or executable is still a resource. And the database you can't containerize?

#### Visualization

slide-type: concept
narrative-pattern: accumulation
techniques: small-multiples
composition: panels
animation: ambient, progressive-reveal
devices: pictograms

### Or connect to what already exists {#external-services}

#### Summary

External services, connection strings and Azure resources marked as existing bring shared databases, partner APIs and provisioned Azure resources into the model, wired with withReference like any other resource; each card lights the code lines it explains.

#### Keywords

AddExternalService, AddConnectionString, addParameter, parameters, existing resources, asExisting, runAsExisting, publishAsExisting, Azure Service Bus, addAzureServiceBus, resource group, withReference, service discovery

#### Captions

- Every team has a shared database, a partner API or Azure resources already provisioned.
- Give each a name in the model: an external service, a connection string, an Azure resource marked as existing.
- Will it create a second Service Bus?
- No. asExisting points at the one you have; runAsExisting or publishAsExisting limit that to local runs or deployments.

#### Visualization

slide-type: code
narrative-pattern: overview-to-detail
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal
devices: highlight
### Agents {#agents}

#### Summary

Band header (Agents): coding agents get the same architecture, runtime and telemetry context developers have.

#### Keywords

agents, AI coding agents, Copilot, Claude Code, MCP, skills, context

#### Captions

- Ducky's Wednesday bug is still open.
- On Thursday, Ducky gets help from an agent.

### Your agent sees what you see {#agent-context}

#### Summary

Aspire gives coding agents the AppHost architecture, live resource state and telemetry evidence.

#### Keywords

coding agents, context, AppHost, runtime, telemetry, aspire describe, aspire otel, GitHub Copilot, GitHub mark, Claude Code, OpenCode, OpenCode logo, VS Code, MCP

#### Captions

- What does an agent need to fix a real bug?
- The architecture from the AppHost, the live state, and the evidence from telemetry.
- And without that?
- It guesses from source, and you review the guess. Watch the difference.

#### Visualization

slide-type: concept
narrative-pattern: accumulation
techniques: small-multiples
composition: panels
animation: progressive-reveal

### An agent fixes it from the trace {#agent-fix}

#### Notes

illustrative

#### Summary

Thursday: Ducky asks a coding agent to fix order 8812; it reads the failing trace with aspire otel traces, opens the worker code the error span points at, fixes the lock order, verifies with aspire start and aspire wait, and returns a one-file fix with its evidence.

#### Keywords

callback, order 8812, coding agent, aspire otel traces, aspire start, aspire wait, error span, deadlock, fix, verify, evidence, flow, Ducky, Thursday

#### Captions

- Thursday. Ducky hands the failed checkout to a coding agent.
- It doesn't guess from source. It asks Aspire for the failing trace and opens only the file the span points at.
- But did the fix actually work?
- It restarted the app, replayed the checkout and came back green, trace attached. So how do you set up your agent?

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey, transformation
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight, annotation
continuity: callback to #checkout-trace

### aspire agent init wires it up {#agent-init}

#### Summary

aspire agent init enables the Aspire plugin and workflow skills for your agents, with optional MCP.

#### Keywords

aspire agent init, skills, plugin, MCP, GitHub Copilot, Claude Code, setup

#### Captions

- One command: aspire agent init.
- Pick your agents, and it installs the Aspire plugin and workflow skills.
- Do I need MCP?
- It's optional, one flag away. Either way, it all runs on the same CLI.

#### Visualization

slide-type: code
narrative-pattern: journey
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal

### Every skill runs on the aspire CLI {#agent-cli}

#### Summary

Aspire's agent skills and MCP server sit on the aspire CLI, which reports live app state and queries aspire.dev docs and API reference at the moment of use.

#### Keywords

aspire CLI, agent skills, MCP, aspire agent mcp, aspire docs search, aspire docs get, aspire api search, aspire api get, live documentation, API reference, aspire describe, aspire otel, aspire logs, aspire wait, GitHub Copilot, Claude Code, OpenCode, flow

#### Captions

- Skills and MCP are thin layers. Underneath, the agent runs the aspire CLI.
- Ask about the app, and it answers from live resources, logs and traces.
- What about APIs newer than the model's training data?
- It searches today's docs on aspire.dev. And inside VS Code, it gets even more.

#### Visualization

slide-type: diagram
analytical-intent: flow, hierarchy
narrative-pattern: overview-to-detail
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: direct-labels

### Your agent gets the controls you have {#editor-tools}

#### Summary

The Aspire extension for VS Code gives agents nine language model tools for the AppHost lifecycle, debugging and diagnostics, and registers the Aspire MCP server (aspire agent mcp) for resources, logs, traces and docs.

#### Keywords

VS Code, Aspire extension, languageModelTools, language model tools, MCP, Model Context Protocol, aspire agent mcp, aspire-mcp-server, aspire_apphost_start, aspire_apphost_stop, aspire_resource_debug, aspire_list_debug_sessions, aspire_debug_session_status, aspire_hot_reload_status, aspire_explain_launch_failure, aspire_open_output, aspire_open_dashboard, list_apphosts, select_apphost, wait_for_resources, execute_resource_command, list_resources, doctor, refresh_tools, list_console_logs, list_structured_logs, list_traces, list_trace_structured_logs, list_integrations, list_docs, search_docs, get_doc, GitHub Copilot, agent mode

#### Captions

- Inside VS Code, the agent gets the same buttons you have.
- Start and stop the AppHost, attach the debugger, explain a launch failure, plus the MCP tools.
- Is that a lot of tools?
- It's every control you'd use yourself, grouped by job. And the Aspire team builds with the same loops.

#### Visualization

slide-type: concept
analytical-intent: part-to-whole
narrative-pattern: overview-to-detail
techniques: table
composition: juxtaposed
animation: progressive-reveal

### Agents help build Aspire itself {#loop-build}

#### Notes

illustrative

#### Summary

Loop one of three in one feature's life: an Aspire dev builds a feature in microsoft/aspire with a coding agent and owns the pull request; agent reviewers take the first pass, teammates review and approve, and it merges into the release branch.

#### Keywords

AI loops, agent loop, microsoft/aspire, pull request, coding agent, agent reviewers, code review, approval, release branch, merge, flow

#### Captions

- Loop one happens before you ever see a feature: inside the Aspire repo.
- An Aspire dev builds it with a coding agent; agent reviewers take the first pass, then teammates approve.
- So who's accountable for what ships?
- The dev who owns the pull request. It merges into the release branch, and that merge starts loop two.

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight

### Every feature drafts its own docs {#loop-docs}

#### Notes

illustrative

#### Summary

Loop two: the merge into the Aspire release branch triggers the PR docs check, an agentic workflow in GitHub Actions that drafts a docs pull request into microsoft/aspire.dev targeting the release branch and assigns the feature's author, who is accountable for the docs landing in the release documentation.

#### Keywords

AI loops, PR docs check, agentic workflow, GitHub Actions, microsoft/aspire.dev, docs pull request, release branch, release documentation, author accountability, flow

#### Captions

- Loop two starts the moment loop one merges.
- The merge triggers the PR docs check, an agentic workflow that drafts the docs pull request on aspire.dev.
- And if nobody reviews the draft?
- Somebody always does: the feature's author is assigned. The feature ships documented, and loop three starts on your machine.

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight
continuity: same layout as #loop-build so the three loops read as one series

### Your agent reads today's release {#loop-ship}

#### Notes

illustrative

#### Summary

Loop three: once a release ships, developers' agents use the Aspire skills, which call the aspire CLI; the CLI revalidates aspire.dev docs and API pages with ETags, serving unchanged pages from its local cache and downloading only what changed, so the agent answers from today's docs.

#### Keywords

AI loops, agent skills, aspire CLI, aspire docs search, aspire api search, ETag, If-None-Match, 304 Not Modified, caching, aspire.dev, release, fresh docs, flow, Ducky

#### Captions

- Loop three runs on your machine, once the release ships.
- Ducky asks their agent for the new feature; the Aspire skills hand the question to the aspire CLI.
- Doesn't it download all the docs every time?
- No. ETags mean unchanged pages come from the cache and only what changed downloads. The agent answers from today's docs.

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: journey, transformation
techniques: flow-diagram
composition: single
animation: staged-transition, progressive-reveal
devices: highlight, annotation
continuity: same layout as #loop-build so the three loops read as one series
### Deploy {#deploy}

#### Summary

Band header (Deploy): the same AppHost model drives deployment all the way to production.

#### Keywords

deploy, publish, production, Docker Compose, Kubernetes, Azure

#### Captions

- Ducky's fix works on a laptop.
- The same model takes it to production.

### Publish artifacts or deploy directly {#publish-or-deploy}

#### Summary

aspire publish writes deployment artifacts with parameter placeholders, and aspire deploy resolves and applies them.

#### Keywords

aspire publish, aspire deploy, artifacts, Docker Compose, Kubernetes manifests, Bicep, parameters, state caching, pipeline

#### Captions

- Two ways out: artifacts or a direct deploy.
- aspire publish hands your pipeline files; aspire deploy resolves parameters and applies the change.
- We already own a pipeline. Do we replace it?
- Keep it and publish into it. Either way, the target is one line.

#### Visualization

slide-type: concept
narrative-pattern: contrast
techniques: small-multiples
composition: juxtaposed
animation: progressive-reveal

### Same model, any target {#deploy-targets}

#### Summary

Adding a Docker Compose, Kubernetes, Azure Container Apps or AWS CDK environment sends the same resources to that target, and the generated compose file calls back to Friday's hand-written one; AWS support comes from the AWS-maintained integration and is in preview.

#### Keywords

deployment targets, AddDockerComposeEnvironment, AddKubernetesEnvironment, AddAzureContainerAppEnvironment, Docker Compose, Kubernetes, Azure Container Apps, Helm, Docker, Azure, AWS, AddAWSCDKEnvironment, AWS CDK, CloudFormation, Aspire.Hosting.AWS, preview, flow, callback

#### Captions

- Add a compose environment, and Friday's hand-written compose file is generated from the model.
- Kubernetes is one more line, Azure Container Apps another.
- And AWS?
- In preview, through the AWS-maintained integration. One model, four targets.

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: accumulation
techniques: flow-diagram, code-listing
composition: single
animation: staged-transition, progressive-reveal
devices: direct-labels
continuity: callback to #three-files

### aspire.dev {#aspire-dev}

#### Summary

Band header (aspire.dev): what goes away, how to install and where to learn next.

#### Keywords

aspire.dev, docs, getting started, install, next steps

#### Captions

- That was Ducky's week, replayed.
- Here's what changes for your team.

### What goes away {#before-after}

#### Summary

Five startup chores go into one AppHost and come out as their replacements: one command, injected ports, startup gated on health checks or Running, one source of truth and one dashboard.

#### Keywords

before and after, recap, README, ports, WaitFor, source of truth, dashboard

#### Captions

- Five chores from Ducky's week go into one AppHost.
- The README, the ports, the sleeps, the drift and the scattered logs come out as their replacements.
- So what does onboarding look like now?
- Let's find out. It's Monday again.

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: transformation
techniques: flow-diagram
composition: juxtaposed
animation: progressive-reveal
devices: highlight

### The README fits on a sticky note {#next-monday}

#### Notes

illustrative

#### Summary

The bookend to Ducky's first Monday: a week later Ducky onboards the next teammate, the fourteen README steps strike through, and three remain: install a container runtime, install the Aspire CLI, clone and run.

#### Keywords

bookend, callback, README, onboarding, next teammate, Mona, Ducky, install, aspire run, container runtime, Docker, Podman

#### Captions

- Next Monday. Mona joins, and Ducky does the onboarding.
- Fourteen steps strike through, one by one.
- What's left?
- A container runtime, the Aspire CLI, then clone and run. Minutes, not half a day. Want to try it?

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: transformation, contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal, staged-transition
devices: highlight
continuity: bookend to #readme-step-14

### Two minutes to your first app {#install}

#### Summary

Install the Aspire CLI with one line, from the install script or WinGet, Homebrew, npm, a dotnet tool, mise or Nix, create a starter app with aspire new or add Aspire with aspire init, then run it.

#### Keywords

install, Aspire CLI, install.ps1, install.sh, WinGet, winget install Microsoft.Aspire, Homebrew, brew install --cask, npm, @microsoft/aspire-cli, dotnet tool install, Aspire.Cli, mise, mise use -g aspire, Nix, nix flake, nix profile add, package managers, aspire new, aspire-starter, aspire-ts-starter, aspire-py-starter, aspire init

#### Captions

- One line installs the CLI, on any OS or package manager.
- aspire new gives you a starter in TypeScript, C# or Python, and aspire run starts it.
- Already have a repo?
- aspire init adds an AppHost next to the code you have. Then where next?

#### Visualization

slide-type: code
narrative-pattern: journey
techniques: code-listing
composition: panels
animation: progressive-reveal

### aspire.dev is the map {#learning-path}

#### Summary

aspire.dev guides the next steps: a first app, integrations, the dashboard and deployment, also searchable from the CLI.

#### Keywords

aspire.dev, documentation, first app, integrations, dashboard, deployment, aspire docs search

#### Captions

- Four stops, the same path as this talk.
- A first app, an integration, the dashboard, then deploy.
- Can my agent read it too?
- aspire docs search brings the same pages into the terminal.

#### Visualization

slide-type: guide
narrative-pattern: journey
techniques: timeline
composition: sequential
animation: progressive-reveal

### Go compose {#finale}

#### Summary

Aspire is free and open source; find docs at aspire.dev, source on GitHub and the community on Discord.

#### Keywords

thanks, aspire.dev, GitHub, microsoft/aspire, Discord, community, open source

#### Captions

- Ducky's first week was the last one like that.
- Make it the last one for your next teammate too.
- Where do I start?
- aspire.dev, GitHub and Discord. Thank you, and go compose.

#### Visualization

slide-type: title
narrative-pattern: contextualization
techniques: illustration
composition: single
animation: ambient
