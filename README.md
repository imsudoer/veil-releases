# Veil Releases

Public release and installer mirror for **Veil** (source code lives in a separate private repository).

- **Latest release (v0.1.0-alpha.18)**: https://github.com/imsudoer/veil-releases/releases/tag/v0.1.0-alpha.18
- **All releases**: https://github.com/imsudoer/veil-releases/releases

## Current Versions

| Platform | Version | Guide | Translation |
| --- | --- | --- | --- |
| Windows | `0.1.0-alpha.17` | [WINDOWS.md](WINDOWS.md) | [RU](WINDOWS.ru.md) |
| Android | `0.1.0-alpha.18` (code `21`) | [ANDROID.md](ANDROID.md) | [RU](ANDROID.ru.md) |
| Keenetic / Entware | `0.1.0-alpha.17` | [ENTWARE.md](ENTWARE.md) | [RU](ENTWARE.ru.md) |
| Server | `0.1.0-alpha.17` | — | — |

## Release Assets (`v0.1.0-alpha.18`)

| File | Size |
| --- | --- |
| [`veil-0.1.0-alpha.17-setup.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-0.1.0-alpha.17-setup.exe) | 24 MB |
| [`veil-0.1.0-alpha.17-win64.zip`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-0.1.0-alpha.17-win64.zip) | 23.5 MB |
| [`veil-0.1.0-alpha.18-android.apk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-0.1.0-alpha.18-android.apk) | 112 MB |
| [`veil-core_0.1.0-alpha.17_aarch64-3.10.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-core_0.1.0-alpha.17_aarch64-3.10.ipk) | 5.1 MB |
| [`veil-core_0.1.0-alpha.17_armv7sf-k3.2.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-core_0.1.0-alpha.17_armv7sf-k3.2.ipk) | 5.4 MB |
| [`veil-core_0.1.0-alpha.17_mipselsf-k3.4.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-core_0.1.0-alpha.17_mipselsf-k3.4.ipk) | 5.2 MB |
| [`veil-server-0.1.0-alpha.17-linux-amd64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-server-0.1.0-alpha.17-linux-amd64) | 19.4 MB |
| [`veil-server-0.1.0-alpha.17-linux-arm64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-server-0.1.0-alpha.17-linux-arm64) | 17 MB |
| [`veil-server-0.1.0-alpha.17-linux-armv7`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-server-0.1.0-alpha.17-linux-armv7) | 17.3 MB |
| [`veil-server-0.1.0-alpha.17-win64.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.18/veil-server-0.1.0-alpha.17-win64.exe) | 19.7 MB |

## SHA256SUMS

```text
8063edcb071d4a633a0f7aaf3a5e9dbb76ba4edf3ad839a0736299dad6bc5516  veil-0.1.0-alpha.17-setup.exe
f9096fb54f946ff09aa71dab27364d2ffdacdc88605b64e8aede5d5409adb519  veil-0.1.0-alpha.17-win64.zip
4cf477d48a9732439402ad803c6d14ceb53f6a0dd25983faa972fb75f08fef46  veil-0.1.0-alpha.18-android.apk
d180f361d3a685bfa4af9cde12cdf7447572047c0ece44aa573242a34bcbee96  veil-core_0.1.0-alpha.17_aarch64-3.10.ipk
8c6d78b385e31854af4deb8170084cad96ee71cd0fb5f593e18aec7cdf497495  veil-core_0.1.0-alpha.17_armv7sf-k3.2.ipk
b98ab6bbcced1e0e2b16d88b51561c2e14a3beb422b7b18b16d09360eb4a3943  veil-core_0.1.0-alpha.17_mipselsf-k3.4.ipk
8c5845e64ddcf91f1c2f277763cf6948e32c37c0c77616d124b3a5981f536d4f  veil-server-0.1.0-alpha.17-linux-amd64
4fc78c6ee54eb7215b577c0abe01e18b8f3b479fc982ea5ca7ccdf1259a41c0c  veil-server-0.1.0-alpha.17-linux-arm64
3d6c76df20e8b16e7d0c1bf1885d7fd7827f4cb4d5f7ca1cdf646326d8f97c3b  veil-server-0.1.0-alpha.17-linux-armv7
511ec8fcad40a829799c6b899df4ad498957c51a62440eb22f86504b0e4c347f  veil-server-0.1.0-alpha.17-win64.exe
```

## What's new in alpha.18

Android fix for metered network reporting on Wi-Fi (Android only; Windows, Entware & Server remain at `alpha.17`).

- **Android unmetered VPN (`VeilVpnService.kt`)**: call `VpnService.Builder.setMetered(false)` on Android 10+ (API 29+) so Android inherits meteredness from the active Wi-Fi/cellular network instead of marking the VPN as metered (fixes Telegram media auto-download and YouTube Music "Waiting for Wi-Fi...").

## What's new in alpha.17

Windows TUN startup fix, `Link default` DPI stealth reset, UAC elevation button, and anonymous whitelist TURN fallbacks (`VK Teams` & `Telemost`).

- **Windows TUN fix (`controller.dart`)**: stopped sending `system_proxy_take: true` in `tun` mode (`system_proxy applies to proxy mode; TUN captures traffic through the routing table`), fixing TUN startup after proxy-takeover consent or toggle edits.
- **DPI stealth level `Link default` chip**: added an explicit `Link default` chip in `Settings -> Protocol` so users can reset overrides (`obfs`, `preamble`, `shape`, `rekey`) back to `veil://` link defaults in one tap.
- **Windows TUN UAC elevation**: added a one-click **Restart as administrator** button in Home error notes and `Settings -> Capture` (`ShellExecuteExW` `runas` relaunch).
- **Whitelist TURN fallbacks (`core/vk/teams.go`, `core/telemost`)**: added anonymous **VK Teams** guest TURN (`vkteams`, automatic fallback whenever existing `veil://` links hit VK `960`/`9005` without a signed-in VK account), **Yandex Telemost** (`core/telemost`), and **VK account sign-in** (`Settings -> VK account`, `veil-core vk`, Keenetic `VK_COOKIES`).

## What's new in alpha.16

Full split routing, smart presets, GeoIP/GeoSite databases, and adaptive self-learning brought to Android with full desktop parity (Windows, Android & Keenetic).

- **Android split-routing TUN (`core/tunrouter`, `core/split`)**: Android now enables `Rule | Global` mode switching, one-tap country bypass presets (`RU` / `BY` / `KZ` with `.ru/.su/.рф` + GeoIP/GeoSite), **Adaptive self-learning** (automatic direct-to-tunnel failover stored per host in `learned-rules.json`), `category-ads-all` GeoSite ad blocking, and per-service `Direct` / `Proxy` / `Block` actions without touching `VpnService.Builder` routes.
- **Android GeoData & Learned Rules bridge (`mobile/veil.go`, `MainActivity.kt`, `MobileCore`)**: exposes `geoDataStatus`, `updateGeoData` (downloads `geoip.dat` & `geosite.dat` directly over the active tunnel when needed, plus deferred background sync after connect), `learnedRules`, and `clearLearnedRules` across `gomobile` and Flutter.
- **Shared routing compiler (`core/split`)**: deduplicated desktop and mobile rule loading, GeoIP/GeoSite expansion, and `ProxyRoute` logic into one shared Go package.
- **Linux ARM server builds**: added prebuilt static `veil-server-<version>-linux-arm64` (`aarch64`) and `veil-server-<version>-linux-armv7` (`armhf`) binaries alongside `linux-amd64` and `win64.exe`.
- **VK account sign-in for `vk-turn` whitelist fallback (`core/vk`)**: VK disabled anonymous calls (`error_code 960/9005`); Veil now supports signing into VK inside Settings (native WebView on Android, Edge/Chrome app popup on Windows), pasting `cookies.txt` / JSON / token (`veil-core vk` / `-vk-cookies` / Keenetic `VK_COOKIES`), and exporting stored cookies for routers without putting account secrets into `veil://` links.
- **Anonymous VK Teams TURN fallback (`core/vk/teams.go`)**: ported guest registration + OK Calls conversation minting from `qWDTT v1.5.0` (`u.myteam.vmailru.net` -> `calls.okcdn.ru`, 2-hour local credential cache and rate-limit guard). Works with `-vk-hash vkteams`, with `-turn-endpoint` links that omit `vkh`, and automatically as a fallback whenever existing `veil://` links hit VK's anonymous-call block (`error_code 960/9005`) without a signed-in VK account.
- **Yandex Telemost TURN whitelist fallback (`core/telemost`)**: added anonymous guest-join (and authenticated `Session_id` room creation) credential resolution via `telemost.yandex.ru` / `cloud-api.yandex.ru` TURN relays through `-telemost` / `Options.Telemost`, alongside `vk-turn`.
- **Windows UAC elevation prompt for TUN mode**: when TUN mode is selected or fails with `Access is denied` without administrator rights, Veil now offers a one-click **Restart as administrator** button in Home error notes and Settings → Capture (`ShellExecuteExW` `runas` relaunch).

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