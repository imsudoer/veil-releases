# Veil Releases

Public release and installer mirror for **Veil** (source code lives in a separate private repository).

- **Latest release (v0.1.0-alpha.16)**: https://github.com/imsudoer/veil-releases/releases/tag/v0.1.0-alpha.16
- **All releases**: https://github.com/imsudoer/veil-releases/releases

## Current Versions

| Platform | Version | Guide | Translation |
| --- | --- | --- | --- |
| Windows | `0.1.0-alpha.16` | [WINDOWS.md](WINDOWS.md) | [RU](WINDOWS.ru.md) |
| Android | `0.1.0-alpha.16` (code `19`) | [ANDROID.md](ANDROID.md) | [RU](ANDROID.ru.md) |
| Keenetic / Entware | `0.1.0-alpha.16` | [ENTWARE.md](ENTWARE.md) | [RU](ENTWARE.ru.md) |
| Server | `0.1.0-alpha.16` | — | — |

## Release Assets (`v0.1.0-alpha.16`)

| File | Size |
| --- | --- |
| [`veil-0.1.0-alpha.16-android.apk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-0.1.0-alpha.16-android.apk) | 112 MB |
| [`veil-0.1.0-alpha.16-setup.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-0.1.0-alpha.16-setup.exe) | 24 MB |
| [`veil-0.1.0-alpha.16-win64.zip`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-0.1.0-alpha.16-win64.zip) | 23.5 MB |
| [`veil-core_0.1.0-alpha.16_aarch64-3.10.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-core_0.1.0-alpha.16_aarch64-3.10.ipk) | 5.1 MB |
| [`veil-core_0.1.0-alpha.16_armv7sf-k3.2.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-core_0.1.0-alpha.16_armv7sf-k3.2.ipk) | 5.4 MB |
| [`veil-core_0.1.0-alpha.16_mipselsf-k3.4.ipk`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-core_0.1.0-alpha.16_mipselsf-k3.4.ipk) | 5.2 MB |
| [`veil-server-0.1.0-alpha.16-linux-amd64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-server-0.1.0-alpha.16-linux-amd64) | 19.4 MB |
| [`veil-server-0.1.0-alpha.16-linux-arm64`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-server-0.1.0-alpha.16-linux-arm64) | 17 MB |
| [`veil-server-0.1.0-alpha.16-linux-armv7`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-server-0.1.0-alpha.16-linux-armv7) | 17.3 MB |
| [`veil-server-0.1.0-alpha.16-win64.exe`](https://github.com/imsudoer/veil-releases/releases/download/v0.1.0-alpha.16/veil-server-0.1.0-alpha.16-win64.exe) | 19.7 MB |

## SHA256SUMS

```text
4857bd8634c93a1ac5aa1c7fe8c3fa203eaee8738f993f6549037cb2d693118d  veil-0.1.0-alpha.16-android.apk
d563b3b48dd5896f3cfda0d8725ba08cf5fdb526f48d540575873bbbe4196b28  veil-0.1.0-alpha.16-setup.exe
89d9f546b4ba21094e3494af205055b9598bc4914730ec0580e253f96df8ccab  veil-0.1.0-alpha.16-win64.zip
477f0fcbc767da3d7bf9d98b58cd859d4366cb4bc8cbd94a54158040f588b749  veil-core_0.1.0-alpha.16_aarch64-3.10.ipk
cfa4b5976673edce9f905260823d2fd27101393f83680ea87a78327c864e883a  veil-core_0.1.0-alpha.16_armv7sf-k3.2.ipk
f80b1ea6b397c90af6be0829e72b701c843fb55d105466aab8996f52ed9278de  veil-core_0.1.0-alpha.16_mipselsf-k3.4.ipk
d0fca43b020a218975f723692c3bacef5eda562fdbb222f3538f7118c8dc0480  veil-server-0.1.0-alpha.16-linux-amd64
426c514002361562bae104fb33ccf88029428e6e3808ea109a0c5072397e5ad9  veil-server-0.1.0-alpha.16-linux-arm64
a95b9eba3b2826234be00dead5682878ac4ad1bd7d9447d76068aa25143915b5  veil-server-0.1.0-alpha.16-linux-armv7
c556164694bc351a3f5a6e02c8b0045ec520566af266630492a58b89bd6d8fb9  veil-server-0.1.0-alpha.16-win64.exe
```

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