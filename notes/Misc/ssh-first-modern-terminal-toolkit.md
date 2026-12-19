---
title: "SSH First: A Modern Terminal Toolkit for AI Work"
description: "A small, security-conscious terminal toolkit for AI work, from SSH trust and remote persistence to reproducible search, logs, transfers, and model downloads."
kind: "guide"
section: "Misc"
status: "Reviewed"
published: "2026-08-24"
updated: "2026-12-19"
checked: "2026-08-24"
version: "1.2"
topics:
  - AI adoption
  - AI agents
  - agent harnesses
  - tool use
  - workflow design
order: 4
---

# SSH First: A Modern Terminal Toolkit for AI Work

## Start with trust

For AI work across laptops, workstations, and compute hosts, SSH is trust and connectivity infrastructure. A terminal toolkit sits on top of that trust relationship. Make the host identity, account, key, and route explicit before adding convenience.

A small non-secret `~/.ssh/config` entry is often enough:

```sshconfig
Host gpu-lab
  HostName gpu.example.edu
  User les
  IdentityFile ~/.ssh/id_ed25519_lab
  IdentitiesOnly yes
```

Verify a new host key through an independent channel before accepting it. `StrictHostKeyChecking` controls what the client does with unknown or changed keys. Do not disable host checking to make a warning disappear. `ssh-keyscan` discovers public host keys, but does not authenticate them. If the collected public host key is in `host-key.pub`, display its fingerprint with `ssh-keygen -l -f host-key.pub`. Compare that fingerprint with the one supplied through the trusted, independent channel. [ssh_config](https://man.openbsd.org/ssh_config), [ssh-keyscan](https://man.openbsd.org/ssh-keyscan), and [ssh-keygen](https://man.openbsd.org/ssh-keygen#l).

Use `ProxyJump` when a bastion is the intended network path. Leave agent forwarding off unless a specific remote workflow requires it and its consequences are understood. Forwarded credentials enlarge the trust boundary.

## Choose an editor and workspace

VS Code, Neovim, or another editor can be the review surface. The control boundary is elsewhere: SSH host identity, repository state, explicit commands, and human review.

## Explicit forwarding

A forward is a host and port mapping, not magic. Bind local research dashboards to loopback and fail early if the mapping cannot be established:

```sh
ssh -N \
  -L 127.0.0.1:8888:127.0.0.1:8888 \
  -L 127.0.0.1:6006:127.0.0.1:6006 \
  -o ExitOnForwardFailure=yes \
  gpu-lab
```

This exposes a remote Jupyter service on local `127.0.0.1:8888` and TensorBoard on local `127.0.0.1:6006`, if those services are listening on the remote loopback addresses. It does not publish them to the network, start them, authenticate them, or prove that they are safe.

[`ExitOnForwardFailure=yes`](https://man.openbsd.org/ssh_config#ExitOnForwardFailure) checks that SSH could set up the listeners, not that a dashboard is reachable through them.

Connection liveness is not process persistence. SSH keepalives only detect connections. Herdr is a persistent terminal workspace whose server owns real pane processes and gives agent-aware lifecycle visibility. Start it in the project you intend to inspect:

```sh
cd ~/project && herdr
```

If the default Herdr session already exists, this reattaches to it. Confirm the active workspace and pane directory before issuing project commands.

Detaching and reattaching preserves live processes, but a full Herdr server restart does not preserve arbitrary processes. It restores layout and may conditionally resume supported native agent sessions. Neither Herdr nor SSH survives a host reboot. Herdr is appropriate when remote jobs, logs, tests, or coding agents need coordinated terminal visibility. Use a scheduler or supervisor for managed compute. Do not use `herdr server stop` as a reset because it ends the session's pane processes. [Herdr concepts](https://herdr.dev/docs/concepts/), [agents](https://herdr.dev/docs/agents/), and [session state](https://herdr.dev/docs/session-state/)

## Durable command core

Use a small set of tools with distinct jobs:

```sh
rg -n "OOM|Traceback|val_loss" logs/
fd -t f -e py -e yaml .
fzf
jq -r 'select(.status == "failed") | [.run_id, .error] | @tsv' runs.jsonl
```

- `rg` searches source, configuration, and logs. Its default exclusions matter when an ignored artifact is relevant.
- `fd` makes project file lists readable.
- `fzf` provides interactive selection. Keep previews local to the workflow that needs them.
- `jq` makes JSON and JSONL triage explicit and reproducible.

Use `bat` as an interactive viewer or an explicit `fzf` preview. Do not make it an implicit `cat` replacement in scripts, pipes, or automated output. [ripgrep](https://github.com/BurntSushi/ripgrep/blob/master/README.md), [fd](https://github.com/sharkdp/fd/blob/master/README.md), [fzf](https://github.com/junegunn/fzf/blob/master/README.md), [jq](https://jqlang.org/manual/), and [bat](https://github.com/sharkdp/bat/blob/master/README.md).

`zoxide` is an optional local navigation aid. It learns machine-specific history, so do not use it in scripts or assume its database travels with a repository. Avoid maintaining several historical `z` tools at once. [zoxide](https://github.com/ajeetdsouza/zoxide/blob/main/README.md)

Starship is optional. Keep it minimal. Avoid prompt commands and broad filesystem scans that make an interactive prompt slow or surprising. [Starship configuration](https://starship.rs/config/)

## Transfers and reproducibility

Before a meaningful transfer, dry run it:

```sh
rsync -avhn --progress results/ gpu-lab:~/runs/results/
```

Review source, destination, and trailing slashes. Add destructive flags such as `--delete` only after a dry run and an explicit ownership decision. `rsync` can use SSH as its remote-shell transport, but it does not make data provenance or deletion safe by itself. [rsync](https://download.samba.org/pub/rsync/rsync.1)

For Python projects, run against the project lock state when one exists:

```sh
uv run --locked python -m pytest
```

A Python lockfile does not pin CUDA, drivers, GPU architecture, system libraries, model weights, data, or hardware behavior. Record those separately for experiments that must be reproduced. [uv project sync](https://docs.astral.sh/uv/concepts/projects/sync/)

For model downloads, pin a full Hub commit and inspect before fetching:

```sh
hf download org/model --revision FULL_COMMIT_HASH --dry-run
```

Then record the resolved revision, file set, and destination. A named branch or tag can move. [Hugging Face downloads](https://huggingface.co/docs/huggingface_hub/guides/download)

Use direnv only for reviewed, executable environment code. It is not a secret manager. Do not approve an unfamiliar `.envrc` without reading it, and do not put long-lived credentials in repository environment files. [direnv](https://direnv.net/)

## Grok Build is optional

The [Grok Build agent](https://docs.grok.com/build/agents-window/agent/overview.md) can edit files and run terminal commands. Before giving it access to a remote repository, review its [approval settings](https://docs.grok.com/build/agents-window/agent/security.md): ordinary workspace edits can be saved without prompting. According to the vendor’s [privacy documentation](https://docs.grok.com/build/agents-window/help/security-and-privacy/privacy.md), Privacy Mode limits training use; prompts and code context can still be sent to model providers.

## Small-environment checklist

Before relying on a new local or remote environment, record:

1. Hostname, operating system, SSH host identity, and repository commit.
2. Python version, lockfile state, relevant CUDA or driver information, and hardware.
3. Model revision, data version or checksum, command line, and output location.
4. Whether work runs in Herdr, a scheduler, a supervisor, or an interactive shell.
5. Port forwards, exposed listeners, credentials in use, and their owner.
6. The human approval boundary for agent edits, transfers, destructive commands, and external actions.

This is enough to make the next decision inspectable without pretending that every environment is identical.

## Sources

- [OpenSSH client configuration](https://man.openbsd.org/ssh_config): trust, identities, forwarding, and ProxyJump.
- [ssh-keyscan](https://man.openbsd.org/ssh-keyscan): discovery only, not host-key authentication.
- [Herdr concepts](https://herdr.dev/docs/concepts/): server-owned panes and detach semantics.
- [Herdr agents](https://herdr.dev/docs/agents/): agent-aware lifecycle visibility.
- [Herdr session state](https://herdr.dev/docs/session-state/): detach, restart, and conditional native restore.
- [rsync manual](https://download.samba.org/pub/rsync/rsync.1): transfer syntax and deletion caveats.
- [uv project sync](https://docs.astral.sh/uv/concepts/projects/sync/): project environment synchronization.
- [Hugging Face downloads](https://huggingface.co/docs/huggingface_hub/guides/download): revision selection and dry runs.
- [Grok Build agent security](https://docs.grok.com/build/agents-window/agent/security.md): vendor-described file and terminal permissions, not a general security model.

## Change history

- **2026-12-19 — v1.2:** Completed the host-key fingerprint example, clarified what a forward and a Herdr attach establish, and updated the optional agent’s permissions and privacy references.
- 2026-08-24, v1.1: Added bounded Herdr persistence and lifecycle guidance.
- 2026-08-24, v1.0: Initial reviewed candidate.
