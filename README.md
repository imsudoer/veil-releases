# Veil Releases

Public release and installer mirror for **Veil** (source code lives in a separate private repository).

- **Latest release (v0.1.0-alpha.14)**: https://github.com/imsudoer/veil-releases/releases/tag/v0.1.0-alpha.14
- **All releases**: https://github.com/imsudoer/veil-releases/releases

## Current Versions

| Platform | Version | Guide | Translation |
| --- | --- | --- | --- |
| Windows | `0.1.0-alpha.14` | [WINDOWS.md](WINDOWS.md) | [RU](WINDOWS.ru.md) |
| Android | `0.1.0-alpha.14` (code `15`) | [ANDROID.md](ANDROID.md) | [RU](ANDROID.ru.md) |
| Server | `0.1.0-alpha.13` | — | — |

## Release Assets (`v0.1.0-alpha.14`)

| File | Size |
| --- | --- |
| [`veil-0.1.0-alpha.14-android.apk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.14/veil-0.1.0-alpha.14-android.apk) | 110.1 MB |
| [`veil-0.1.0-alpha.14-setup.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.14/veil-0.1.0-alpha.14-setup.exe) | 23.8 MB |
| [`veil-0.1.0-alpha.14-win64.zip`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.14/veil-0.1.0-alpha.14-win64.zip) | 23.3 MB |
| [`veil-server-0.1.0-alpha.13-linux-amd64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.14/veil-server-0.1.0-alpha.13-linux-amd64) | 19.3 MB |
| [`veil-server-0.1.0-alpha.13-win64.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.14/veil-server-0.1.0-alpha.13-win64.exe) | 19.6 MB |

## SHA256SUMS

```text
5bc0f66923947e216a0933b9ed0479ab1d28917d292876002ce394b5a2f8abe5  veil-0.1.0-alpha.14-android.apk
a86af43ed3d533480ea3a4163d7ce521fa56a3a56b819a18a17d0f2fe9064b9e  veil-0.1.0-alpha.14-setup.exe
f34a6f75e66c65a240024407d6fc61564939ff7e68a65a35322314723cae8935  veil-0.1.0-alpha.14-win64.zip
1966b6426c6f5927cc3500d02c08aa9ba644c5b5cf695d7ef9f7dc487cfc8cbe  veil-server-0.1.0-alpha.13-linux-amd64
6607b78dd0eeba1f72233c8520d0bdd560b8873891bf1c5c0441cacbc16d5389  veil-server-0.1.0-alpha.13-win64.exe
```

## What's new in alpha.14

Faster uploads, adaptive routing fallback, automatic GeoIP/GeoSite rules, and the reworked `Rules` & protocol settings experience (Windows & Android).

- **Upload throughput**: eliminated cross-class stream/UDP mixing via `SameClassSpread` and 5-tuple flow pinning in `SendIP`; raised netstack rings (`channel.New(4096)` and 4 MiB send window); relaxed client upload FEC gating (`ExplicitFEC`); added per-path queue drop counters (`dropped`) to status and path views.
- **Automatic GeoData (`core/geodata`)**: automatically discovers, validates, and fetches `geoip.dat` / `geosite.dat`, with clean rule priority resolution in `buildSplit` (manual domains/services -> GeoSite -> GeoIP -> default route).
- **Adaptive self-learning (`AdaptiveStore`)**: failed/timed-out direct dials are learned into `learned_rules` and transparently routed through the tunnel on retry, with one-click promote or clear controls in the UI.
- **Reworked Routing & Protocol UI**: global `Rule | Global` switch on `Home` and in the `Rules` tab, one-tap country direct bypass (`ru`/`su`/`xn--p1ai` + GeoIP/GeoSite + system proxy), compact service rulesets, ad blocking, protocol tuning (`fec`, `spread_mode`, `obfs`, `shape`, `preamble`, `rekey`), and path diagnostics toggles.

## What's new in alpha.13

Transport throughput and stability improvements for `wss` and `udp`, eliminating false `path lossy` and `path down` alerts.

- Preserved MTU `1400` when `udp` wins transport racing (`CapSafePad` decoupled from `CapBatch`), while reliable standby paths (`wss`, `tcp`, `h2`) enable framing batching via `PathBindBatch` and auto-reconnect with backoff on socket failure.
- Coalesced `wss` frames up to 128 frames / 48 KiB within a 4 ms / 200 µs burst window; control frames (`0x07`, `0x09`, `0x06`, handshake responses, and batch markers) use a dedicated priority queue.
- Smoothed loss handling on hybrid paths: skipped redundant FEC on stream paths (`wss`/`tcp`/`h2`) even when `udp` is alive, tuned `ParityForLoss` (`1->2` at 5%) and `lossWeight` (`10`), and stopped counting late packets at replay window boundaries as fresh losses.
- Faster session crypto & proxy hot paths: pooled `ChaCha8` RNGs in `Session.SealOn` (~900 MB/s single-thread), 2048 netstack buffer, and 64 KiB copy pools in `core/proxy`.

## What's new in alpha.12

Throughput & WebSocket batching release (compatible with prior links and clients).

- Bundled multiple tunnel frames into a single WebSocket message (up to 64 frames / 16 KiB), raising loopback throughput by +29–32%. Negotiated cleanly via `CapBatch` / `TypeBatch`.
- Raised tunnel MTU to `1400` (from `1280`) while clamping tail padding via `SafePad` to stay inside the 1472-byte IPv4 UDP budget.
- Skipped redundant FEC parity on reliable TCP-backed transports (`wss`, `h2`, `quic`, `tcp`) unless explicitly requested.
- Increased proxy send ring to `4096` messages and gated loss feedback reporting below 32 packets so single random drops do not lock parity high.

## What's new in alpha.11

In-place upgrades that preserve shortcuts, settings, and active tunnel state across restarts.

- Installer detects existing installs (`0.1.0-alpha.10 -> 0.1.0-alpha.11`), remembers checkbox selections in `%APPDATA%\veil\installer.ini`, and stages into `%TEMP%` if `%LOCALAPPDATA%` permissions reject `.staging`.
- Live tunnel state is recorded in `%APPDATA%\veil\state.json` and checked against the running PID before closing `veil_ui.exe`; if connected, the updated client launches with `--resume` to bring the tunnel right back up.