# Veil Releases

Public release and installer mirror for **Veil** (source code lives in a separate private repository).

- **Latest release (v0.1.0-alpha.15)**: https://github.com/imsudoer/veil-releases/releases/tag/v0.1.0-alpha.15
- **All releases**: https://github.com/imsudoer/veil-releases/releases

## Current Versions

| Platform | Version | Guide | Translation |
| --- | --- | --- | --- |
| Windows | `0.1.0-alpha.15` | [WINDOWS.md](WINDOWS.md) | [RU](WINDOWS.ru.md) |
| Android | `0.1.0-alpha.15` (code `18`) | [ANDROID.md](ANDROID.md) | [RU](ANDROID.ru.md) |
| Keenetic / Entware | `0.1.0-alpha.15` | [ENTWARE.md](ENTWARE.md) | [RU](ENTWARE.ru.md) |
| Server | `0.1.0-alpha.13` | — | — |

## Release Assets (`v0.1.0-alpha.15`)

| File | Size |
| --- | --- |
| [`veil-0.1.0-alpha.15-android.apk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-0.1.0-alpha.15-android.apk) | 110.7 MB |
| [`veil-0.1.0-alpha.15-setup.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-0.1.0-alpha.15-setup.exe) | 23.9 MB |
| [`veil-0.1.0-alpha.15-win64.zip`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-0.1.0-alpha.15-win64.zip) | 23.4 MB |
| [`veil-core_0.1.0-alpha.15_aarch64-3.10.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-core_0.1.0-alpha.15_aarch64-3.10.ipk) | 5.1 MB |
| [`veil-core_0.1.0-alpha.15_armv7sf-k3.2.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-core_0.1.0-alpha.15_armv7sf-k3.2.ipk) | 5.4 MB |
| [`veil-core_0.1.0-alpha.15_mipselsf-k3.4.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-core_0.1.0-alpha.15_mipselsf-k3.4.ipk) | 5.2 MB |
| [`veil-server-0.1.0-alpha.13-linux-amd64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-server-0.1.0-alpha.13-linux-amd64) | 19.3 MB |
| [`veil-server-0.1.0-alpha.13-win64.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.15/veil-server-0.1.0-alpha.13-win64.exe) | 19.6 MB |

## SHA256SUMS

```text
efc280b6e9a6c82db96a846a19b76a4fb875fbcce963a9a5f1727a551070b122  veil-0.1.0-alpha.15-android.apk
892b525004004fbfed18d61f4c53c663854c23d1b37181a2c0fd5d0b003c3720  veil-0.1.0-alpha.15-setup.exe
1169a9fa19a2ee8a2f8ef5573c7de1086df8788e9e67a2f3b829335b44e821d1  veil-0.1.0-alpha.15-win64.zip
aed0737b7718f6e70a6808622ba5e1ac33e0c7e35413d718f649f3aa1faea440  veil-core_0.1.0-alpha.15_aarch64-3.10.ipk
0308f7967fc5d7928195bc999eda6fa4b2db50b9cf9b7fde56ddbb596e4cc193  veil-core_0.1.0-alpha.15_armv7sf-k3.2.ipk
76014d8117be659488b7ad992e04f8d434c0e2c927f41e8615312db7298f58ea  veil-core_0.1.0-alpha.15_mipselsf-k3.4.ipk
1966b6426c6f5927cc3500d02c08aa9ba644c5b5cf695d7ef9f7dc487cfc8cbe  veil-server-0.1.0-alpha.13-linux-amd64
6607b78dd0eeba1f72233c8520d0bdd560b8873891bf1c5c0441cacbc16d5389  veil-server-0.1.0-alpha.13-win64.exe
```

## What's new in alpha.15

Upload & multipath stability improvements plus full Keenetic / Entware router packaging (Windows, Android & Keenetic).

- **Stop `SameClassSpread` flapping between `udp` and `wss`**: anchored `SameClassSpread` (`rebuildSpread`) to the active path's delivery class and updated `pickActive` to rebuild the spread plan after `setActive` completes, preventing 2-second `[wss:100]` <-> `[udp:100]` flips on minor RTT jitter.
- **Asymmetric uplink loss scoring (`TypeFeedback`)**: server-reported client-to-server upload loss (`txLossPm`) is now folded into `pathState.score()` (`max(rxLossPm, txLossPm)`), so paths throttled or dropping packets on upload automatically fail over to healthy `wss` instead of trapping TCP uploads on degraded UDP.
- **Probe jitter headroom**: widened `spreadStaleAge` to `1.5 * probeIntervalStandby + 2 * rtt + 500 ms` so ±20% jittered standby probes do not transiently drop healthy backup paths.
- **Keenetic / Entware router package (`veil setup`)**: added interactive `veil` router CLI, preconfigured `veil.conf` + `rules.txt` (preserved via `conffiles`), `BYPASS_GEOIP`/`BYPASS_GEOSITE`/`PROXY_GEOSITE`/`BLOCK_GEOSITE` rulesets, `STEALTH` presets, `TUN_SUBNETS` policy routing, and automated builds for `mipselsf-k3.4`, `aarch64-3.10`, and `armv7sf-k3.2`.

## What's new in alpha.14

Faster uploads, adaptive routing fallback, automatic GeoIP/GeoSite rules, and the reworked `Rules` & protocol settings experience (Windows & Android).

- **Upload throughput**: eliminated cross-class stream/UDP mixing via `SameClassSpread` and 5-tuple flow pinning in `SendIP`; raised netstack rings (`channel.New(4096)` and 4 MiB send window); relaxed client upload FEC gating (`ExplicitFEC`); added per-path queue drop counters (`dropped`) to status and path views.
- **Standby `wss` stability & RTT tracking**: cleared stale `rttNS` / `lossPm` on path reconnect (`runPath`), clamped single delayed TCP-RTO `TypePathAck` outliers to `max(3 * rtt, 500 ms)` in the EMA, and raised `standbyPathDownAfter` to `14 s` (keeping `8 s` active) to prevent false `path down` flaps.
- **Automatic GeoData (`core/geodata`)**: automatically discovers, validates, and fetches `geoip.dat` / `geosite.dat`, with clean rule priority resolution in `buildSplit` (manual domains/services -> GeoSite -> GeoIP -> default route).
- **Adaptive self-learning (`AdaptiveStore`)**: failed/timed-out direct dials are learned into `learned_rules` and transparently routed through the tunnel on retry, with one-click promote or clear controls in the UI.
- **Reworked Routing & Protocol UI**: global `Rule | Global` switch on `Home` and in the `Rules` tab, one-tap country direct bypass (`ru`/`su`/`xn--p1ai` + GeoIP/GeoSite + system proxy), compact service rulesets, ad blocking, protocol tuning (`fec`, `spread_mode`, `obfs`, `shape`, `preamble`, `rekey`), **DPI stealth level** presets (`Light` / `Balanced` / `Maximum`), and path diagnostics toggles.
- **AmneziaWG 3.1-inspired Anti-AI DPI Stealth**: added `ObfsStealth` bimodal ACK-size flattening (`192–320` B floor without exceeding MTU budget), randomized pre-handshake `junk` / `auto` preambles with 2–14 ms IAT jitter, and ±20% probe interval jitter.
- **GitHub Auto-Updater**: built-in release checks against `imsudoer/veil-releases` on startup and configurable background intervals, with SHA-256 verification and silent self-update on Windows / FileProvider APK install on Android.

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