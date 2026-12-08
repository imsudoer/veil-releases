(() => {
  const ORDER = [
    "getting-started",
    "windows",
    "android",
    "entware",
    "keys",
    "routing",
    "capture",
    "server",
    "updates",
    "troubleshooting"
  ];

  // Expanded synonym dictionary for local search
  const SYNONYMS = {
    "kill switch": ["килл-свитч", "killswitch", "блокировка трафика", "tun"],
    "килл-свитч": ["kill switch", "tun", "блокировка трафика"],
    "sha256": ["контрольная сумма", "checksum", "проверить файл", "sha256sums", "get-filehash"],
    "qr": ["телефон", "перенос ключа", "камера", "show qr", "scan qr"],
    "keenetic": ["entware", "роутер", "opkg", "ipk", "mipselsf", "aarch64", "armv7sf"],
    "entware": ["keenetic", "роутер", "opkg", "ipk", "veil setup"],
    "systemd": ["юнит", "служба", "service", "daemon", "journald", "сервер"],
    "юнит": ["systemd", "service", "сервер"],
    "квота": ["quota", "лимит", "limit", "usage.json", "rate"],
    "quota": ["квота", "лимит", "rate", "bps"],
    "rate": ["скорость", "ограничение", "bps", "квота"],
    "smartscreen": ["windows", "предупреждение", "подпись", "установка"],
    "always-on": ["android", "постоянный vpn", "уведомления", "on locked"],
    "per-app": ["исключения", "приложения", "банки", "android"],
    "подписка": ["subscription", "choose a server", "refresh now"],
    "subscription": ["подписка", "choose a server", "refresh now"]
  };

  const DOCS = {
    "getting-started": {
      group: { ru: "Старт", en: "Start" },
      title: { ru: "Установить и подключить Veil", en: "Install and connect Veil" },
      lead: {
        ru: "Выберите платформу, установите клиент, проверьте контрольную сумму и добавьте ключ доступа.",
        en: "Pick your platform, install the client, verify checksums, and import your access key."
      },
      ru: `
        <h2 id="platforms">Выбор платформы</h2>
        <p>Veil выпускается единым набором артефактов под клиентские устройства, домашние роутеры и серверные узлы. Все клиенты используют один и тот же формат ключа <code>veil://</code>.</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Платформа</th><th>Файл релиза</th><th>Требования</th><th>Основной режим</th></tr></thead>
            <tbody>
              <tr><td>Windows</td><td><code>setup.exe</code> / <code>win64.zip</code></td><td>Windows 10/11 x64</td><td>System Proxy (без админа) или TUN</td></tr>
              <tr><td>Android</td><td><code>android.apk</code></td><td>Android 8.0+ (arm64)</td><td>VpnService TUN + Per-app</td></tr>
              <tr><td>Роутер (Entware)</td><td><code>veil-core_*.ipk</code></td><td>opkg + <code>ca-bundle</code></td><td>SOCKS5/HTTP proxy или TUN</td></tr>
              <tr><td>Сервер</td><td><code>veil-server-*</code></td><td>Linux amd64/arm64 или Windows</td><td>Автономный узел без БД</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="steps">Три шага до подключения</h2>
        <ol>
          <li>Скачайте сборку для вашей системы из <a class="text-link" href="index.html#downloads">реестра загрузок</a> и при необходимости проверьте её по <code>SHA256SUMS</code>.</li>
          <li>Запустите клиент и вставьте полученную ссылку <code>veil://…</code>, URL подписки или отсканируйте QR-код с другого устройства.</li>
          <li>Нажмите <strong>Подключить</strong>. Через пару секунд на главном экране появится статус <code>Connected</code>, имя сервера и регион выхода трафика.</li>
        </ol>

        <h2 id="multi-device">Работа на нескольких устройствах</h2>
        <p>Одну ссылку <code>veil://</code> можно использовать одновременно на восьми устройствах — например, на домашнем ПК, ноутбуке, смартфоне и роутере. Каждое устройство получает и запоминает собственный внутренний адрес, поэтому они не вытесняют друг друга.</p>

        <div class="doc-note">
          <span class="doc-note-label">Важно</span>
          Ссылка <code>veil://</code> и её QR-код содержат приватный ключ доступа. Передавайте их только по личному каналу и не публикуйте скриншоты кода.
        </div>
      `,
      en: `
        <h2 id="platforms">Platform overview</h2>
        <p>Veil ships synchronized builds for desktop, mobile, routers, and standalone servers. Every client accepts the same <code>veil://</code> access key format.</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Platform</th><th>Release artifact</th><th>Requirements</th><th>Default mode</th></tr></thead>
            <tbody>
              <tr><td>Windows</td><td><code>setup.exe</code> / <code>win64.zip</code></td><td>Windows 10/11 x64</td><td>System Proxy (no admin) or TUN</td></tr>
              <tr><td>Android</td><td><code>android.apk</code></td><td>Android 8.0+ (arm64)</td><td>VpnService TUN + Per-app</td></tr>
              <tr><td>Router (Entware)</td><td><code>veil-core_*.ipk</code></td><td>opkg + <code>ca-bundle</code></td><td>SOCKS5/HTTP proxy or TUN</td></tr>
              <tr><td>Server</td><td><code>veil-server-*</code></td><td>Linux amd64/arm64 or Windows</td><td>Standalone node, no DB</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="steps">Three steps to connect</h2>
        <ol>
          <li>Download the build for your device from the <a class="text-link" href="index.html#downloads">downloads registry</a> and verify it against <code>SHA256SUMS</code>.</li>
          <li>Launch the client and paste your <code>veil://…</code> key, add a subscription URL, or scan a QR code from desktop.</li>
          <li>Click <strong>Connect</strong>. The Home screen displays <code>Connected</code>, your server label, and the exit region.</li>
        </ol>

        <h2 id="multi-device">Concurrent devices</h2>
        <p>A single <code>veil://</code> link works across up to eight devices at the same time — desktop, laptop, phone, and router. Each device receives and remembers its own tunnel address without displacing others.</p>

        <div class="doc-note">
          <span class="doc-note-label">Important</span>
          A <code>veil://</code> link and its QR code contain private access credentials. Never share screenshots or paste keys into public chats.
        </div>
      `
    },

    windows: {
      group: { ru: "Клиенты", en: "Clients" },
      title: { ru: "Veil для Windows", en: "Veil for Windows" },
      lead: {
        ru: "Установка на Windows 10/11 x64, обновление поверх текущей сборки, портативный архив и удаление.",
        en: "Installing on Windows 10/11 x64, in-place upgrades, portable ZIP, and clean uninstall."
      },
      ru: `
        <h2 id="variants">Варианты поставки</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Вариант</th><th>Куда ставится</th><th>Права администратора</th><th>Обновление</th></tr></thead>
            <tbody>
              <tr><td><code>veil-*-setup.exe</code></td><td><code>%LOCALAPPDATA%\\Veil</code></td><td>Не нужны</td><td>Поверх текущей версии с сохранением ключей</td></tr>
              <tr><td><code>veil-*-win64.zip</code></td><td>Любая папка (например, <code>C:\\Veil</code>)</td><td>Не нужны (для System Proxy)</td><td>Замена файлов при закрытом клиенте</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="install">Установка через инсталлятор</h2>
        <ol>
          <li>Скачайте <code>setup.exe</code> и запустите его. Установщик работает в пространстве текущего пользователя: профили и настройки хранятся в <code>%APPDATA%\\veil</code>.</li>
          <li>Если Windows SmartScreen покажет экран «Windows защитила ваш компьютер», нажмите <strong>Подробнее</strong> → <strong>Выполнить в любом случае</strong>. Сборка распространяется напрямую без коммерческого сертификата подписи; её подлинность проверяется по <code>SHA256SUMS</code>.</li>
          <li>При обновлении поверх уже установленного Veil инсталлятор сам попросит клиент аккуратно свернуть туннель и выйти, поэтому установка не спотыкается о занятые файлы, а все профили остаются на месте.</li>
        </ol>

        <h2 id="portable">Портативный запуск</h2>
        <p>Распакуйте <code>win64.zip</code> целиком в отдельную папку и запускайте <code>veil_ui.exe</code>. Не запускайте клиент прямо из окна архиватора: рядом с интерфейсом должны лежать исполняемый файл ядра и библиотека TUN-драйвера.</p>

        <h2 id="first-run">Первое подключение</h2>
        <ol>
          <li>Вставьте ссылку <code>veil://…</code> в поле ключа — интерфейс сразу подтвердит корректность формата.</li>
          <li>Оставьте режим <code>System proxy</code> (без прав администратора) или выберите <code>TUN</code> для туннелирования всего трафика устройства.</li>
          <li>Нажмите <code>Connect now</code>. На экране <code>Statistics</code> отображаются внешний адрес выхода, провайдер, транспорт и активные пути.</li>
        </ol>

        <h2 id="uninstall">Удаление</h2>
        <p>Меню «Пуск» → <code>Uninstall Veil</code> (или «Параметры» → «Приложения»). Деинсталлятор сам остановит клиент, вернёт прежний системный прокси и удалит каталог программы. Профили и настройки сохраняются, если не отметить галочку удаления пользовательских данных.</p>
      `,
      en: `
        <h2 id="variants">Package formats</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Package</th><th>Location</th><th>Admin rights</th><th>Upgrading</th></tr></thead>
            <tbody>
              <tr><td><code>veil-*-setup.exe</code></td><td><code>%LOCALAPPDATA%\\Veil</code></td><td>Not required</td><td>In-place over existing install, keys preserved</td></tr>
              <tr><td><code>veil-*-win64.zip</code></td><td>Any folder (e.g. <code>C:\\Veil</code>)</td><td>Not required (System Proxy)</td><td>Replace files while client is closed</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="install">Installer setup</h2>
        <ol>
          <li>Download and run <code>setup.exe</code>. It installs per-user while profiles and routing settings live in <code>%APPDATA%\\veil</code>.</li>
          <li>If Windows SmartScreen displays “Windows protected your PC”, click <strong>More info</strong> → <strong>Run anyway</strong>. Releases are unsigned by a commercial CA; verify integrity via <code>SHA256SUMS</code>.</li>
          <li>When upgrading, the installer gracefully asks a running or tray-minimized client to tear down the tunnel and exit before replacing files.</li>
        </ol>

        <h2 id="portable">Portable archive</h2>
        <p>Extract the entire <code>win64.zip</code> archive into a dedicated directory and run <code>veil_ui.exe</code>. Do not launch directly inside an archive previewer because the UI requires the sidecar core and TUN library next to it.</p>

        <h2 id="first-run">First connection</h2>
        <ol>
          <li>Paste your <code>veil://…</code> link; the field validates the link immediately.</li>
          <li>Keep <code>System proxy</code> for elevation-free use or choose <code>TUN</code> for full-device capture.</li>
          <li>Click <code>Connect now</code>. The <code>Statistics</code> card shows exit IP, provider, active transport, and path latencies.</li>
        </ol>

        <h2 id="uninstall">Clean uninstall</h2>
        <p>Open Start → <code>Uninstall Veil</code> (or Settings → Apps). The uninstaller stops the client, restores any prior system proxy, and removes binaries while keeping profiles unless explicitly checked for removal.</p>
      `
    },

    android: {
      group: { ru: "Клиенты", en: "Clients" },
      title: { ru: "Veil для Android", en: "Veil for Android" },
      lead: {
        ru: "Установка APK на Android 8.0+ (arm64), постоянный VPN, плитка быстрых настроек и смена сети.",
        en: "APK installation on Android 8.0+ (arm64), Always-on VPN, Quick Settings tile, and network handoff."
      },
      ru: `
        <h2 id="install">Установка и обновление APK</h2>
        <ol>
          <li>Скачайте <code>veil-*-android.apk</code> на устройство с Android 8.0+ (arm64) и откройте файл.</li>
          <li>Разрешите установку из браузера или проводника. Play Protect может предупредить о неизвестном источнике — выберите <strong>Установить всё равно</strong>.</li>
          <li>Обновления ставятся прямо поверх установленного приложения с сохранением всех серверов и правил.</li>
        </ol>

        <h2 id="permissions">Разрешения при первом запуске</h2>
        <ul>
          <li><strong>Запрос VPN:</strong> обязателен для создания системного туннеля Android (<code>VpnService</code>).</li>
          <li><strong>Уведомления:</strong> Android требует постоянное уведомление («Veil is on») с кнопкой <code>Stop</code>, чтобы система не выгружала службу в фоне. Состав отображаемых деталей настраивается в <code>Settings → Notification</code>.</li>
        </ul>

        <h2 id="controls">Плитка и смена сети</h2>
        <ul>
          <li><strong>Плитка быстрых настроек:</strong> добавьте <code>Veil</code> в шторку Android, чтобы включать и останавливать последний профиль в одно касание.</li>
          <li><strong>Переключение Wi-Fi ↔ LTE:</strong> при смене сети или выходе из спящего режима туннель автоматически переподнимается.</li>
          <li><strong>Смахивание приложения:</strong> закрытие окна UI из списка недавних задач не останавливает VPN — служба работает независимо.</li>
        </ul>

        <h2 id="always-on">Always-on VPN (защита от утечек)</h2>
        <p>Карточка <code>Settings → Always-on VPN</code> отображает текущий системный статус и ведёт в системный экран Android:</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Статус</th><th>Поведение системы</th></tr></thead>
            <tbody>
              <tr><td><code>not set</code></td><td>Система не следит за службой после принудительной остановки.</td></tr>
              <tr><td><code>on · not locked</code></td><td>Android перезапустит Veil при падении, но в паузе трафик идёт напрямую.</td></tr>
              <tr><td><code>on · locked</code></td><td>Включён «Блокировать подключения без VPN»: ни один пакет не уйдёт мимо туннеля.</td></tr>
            </tbody>
          </table>
        </div>
      `,
      en: `
        <h2 id="install">Installing &amp; updating the APK</h2>
        <ol>
          <li>Download <code>veil-*-android.apk</code> on an Android 8.0+ (arm64) device and open it.</li>
          <li>Allow installation from your browser or file manager. If Play Protect warns about an app distributed outside Google Play, choose <strong>Install anyway</strong>.</li>
          <li>Upgrades install in place over existing releases while preserving all servers and rules.</li>
        </ol>

        <h2 id="permissions">First-launch permissions</h2>
        <ul>
          <li><strong>VPN request:</strong> required by Android's <code>VpnService</code> API.</li>
          <li><strong>Notifications:</strong> required to keep the foreground service alive with a persistent “Veil is on” notification and <code>Stop</code> action. Displayed metrics can be customized under <code>Settings → Notification</code>.</li>
        </ul>

        <h2 id="controls">Quick tile &amp; network handoff</h2>
        <ul>
          <li><strong>Quick Settings tile:</strong> add the <code>Veil</code> tile to toggle your active profile directly from the notification shade.</li>
          <li><strong>Wi-Fi ↔ LTE handoff:</strong> switching networks automatically re-establishes the tunnel.</li>
          <li><strong>Swiping away the app:</strong> closing the UI window does not stop the background VPN service.</li>
        </ul>

        <h2 id="always-on">Always-on VPN</h2>
        <p><code>Settings → Always-on VPN</code> shows the live system state and opens Android's VPN configuration screen:</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>State</th><th>System behavior</th></tr></thead>
            <tbody>
              <tr><td><code>not set</code></td><td>Android does not auto-restart the service if killed.</td></tr>
              <tr><td><code>on · not locked</code></td><td>Android restarts Veil after a crash, though brief unencrypted traffic is allowed in between.</td></tr>
              <tr><td><code>on · locked</code></td><td>“Block connections without VPN” is active — zero traffic can leave outside the tunnel.</td></tr>
            </tbody>
          </table>
        </div>
      `
    },

    entware: {
      group: { ru: "Клиенты", en: "Clients" },
      title: { ru: "Entware / Keenetic", en: "Entware / Keenetic" },
      lead: {
        ru: "Установка пакета .ipk на роутер, выбор архитектуры, настройка proxy/TUN и справочник veil.conf.",
        en: "Installing the .ipk package on routers, architecture selection, proxy/TUN modes, and veil.conf reference."
      },
      ru: `
        <h2 id="arch">Как узнать архитектуру</h2>
        <p>Подключитесь к Entware по SSH и выполните <code>opkg print-architecture</code>, либо выберите пакет по модели:</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Пакет</th><th>Архитектура</th><th>Примеры устройств</th></tr></thead>
            <tbody>
              <tr><td><code>mipselsf-k3.4</code></td><td>MT7621 (mipsle)</td><td>Keenetic Giga, Ultra (KN-1810), Viva, Hero, Hopper</td></tr>
              <tr><td><code>aarch64-3.10</code></td><td>ARM64</td><td>Keenetic Peak, Ultra (KN-1811), Titan, Challenger SE</td></tr>
              <tr><td><code>armv7sf-k3.2</code></td><td>ARMv7</td><td>Keenetic Skipper, Duo, Hero 4G+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="install">Установка и мастер <code>veil setup</code></h2>
        <div class="code-block">
          <div class="code-head">
            <span>SSH (Entware)</span>
            <button class="copy-btn" type="button" data-copy="opkg update && opkg install ca-bundle&#10;opkg install /tmp/veil-core_0.1.0-alpha.19_mipselsf-k3.4.ipk&#10;veil setup">Копировать</button>
          </div>
          <pre><code>opkg update &amp;&amp; opkg install ca-bundle
opkg install /tmp/veil-core_0.1.0-alpha.19_mipselsf-k3.4.ipk
veil setup</code></pre>
        </div>
        <p>Пакет <code>ca-bundle</code> обязателен для проверки TLS-сертификатов. Модули <code>kmod-tun</code>, <code>iproute2</code> и <code>iptables</code> из Entware не требуются: устройство <code>/dev/net/tun</code> предоставляет прошивка самого роутера. Мастер <code>veil setup</code> сохранит ключ в <code>/opt/etc/veil/link.txt</code> (права <code>0600</code>), настроит режим, загрузит базы маршрутизации и запустит службу.</p>

        <h2 id="modes">Режимы работы (<code>proxy</code> и <code>tun</code>)</h2>
        <ul>
          <li><strong>proxy</strong> (по умолчанию) — поднимает SOCKS5/HTTP-CONNECT на <code>0.0.0.0:1080</code> без правки системных таблиц маршрутизации.</li>
          <li><strong>tun</strong> — открывает <code>/dev/net/tun</code>. Если указать <code>TUN_SUBNETS='192.168.1.0/24'</code>, init-скрипт <code>S99veil</code> автоматически настроит policy routing в таблице <code>100</code> (с сохранением прямого доступа к локальным диапазонам RFC1918) и уберёт правила при остановке.</li>
        </ul>

        <h2 id="conf">Параметры <code>/opt/etc/veil/veil.conf</code></h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Параметр</th><th>Пример значения</th><th>Назначение</th></tr></thead>
            <tbody>
              <tr><td><code>MODE</code></td><td><code>proxy</code> / <code>tun</code></td><td>Локальный прокси или системный TUN-интерфейс</td></tr>
              <tr><td><code>LISTEN</code></td><td><code>0.0.0.0:1080</code></td><td>Адрес прослушивания в режиме <code>proxy</code></td></tr>
              <tr><td><code>TUN_SUBNETS</code></td><td><code>192.168.1.0/24</code></td><td>Подсети LAN для автоматического policy routing в <code>tun</code></td></tr>
              <tr><td><code>ROUTING</code></td><td><code>rule</code> / <code>global</code></td><td>Сплит-маршрутизация по правилам или весь трафик</td></tr>
              <tr><td><code>BYPASS_GEOIP</code></td><td><code>ru,by</code></td><td>Коды стран GeoIP, идущие напрямую</td></tr>
              <tr><td><code>PROXY_GEOSITE</code></td><td><code>youtube,discord</code></td><td>Категории GeoSite, принудительно идущие через Veil</td></tr>
              <tr><td><code>BLOCK_GEOSITE</code></td><td><code>category-ads-all</code></td><td>Блокировка рекламы на уровне роутера</td></tr>
              <tr><td><code>ENABLED</code></td><td><code>yes</code> / <code>no</code></td><td>Автозапуск службы при старте роутера (<code>S99veil</code>)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="commands">Повседневные команды CLI</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell</span>
            <button class="copy-btn" type="button" data-copy="veil status&#10;veil rules add proxy .example.com&#10;veil set ROUTING=rule&#10;veil geodata update&#10;veil doctor&#10;veil logs -f&#10;veil restart">Копировать</button>
          </div>
          <pre><code>veil status                         <span class="c"># состояние туннеля, правил и баз</span>
veil rules add proxy .example.com   <span class="c"># добавить домен в /opt/etc/veil/rules.txt</span>
veil set ROUTING=rule               <span class="c"># изменить параметр в veil.conf</span>
veil geodata update                 <span class="c"># обновить geoip.dat и geosite.dat</span>
veil doctor                         <span class="c"># проверка доступности транспортов с роутера</span>
veil logs -f                        <span class="c"># живой лог /opt/var/log/veil.log</span>
veil restart                        <span class="c"># применить изменения</span></code></pre>
        </div>
      `,
      en: `
        <h2 id="arch">Checking router architecture</h2>
        <p>Connect over SSH to Entware and run <code>opkg print-architecture</code>, or match your Keenetic model below:</p>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Package</th><th>Architecture</th><th>Example models</th></tr></thead>
            <tbody>
              <tr><td><code>mipselsf-k3.4</code></td><td>MT7621 (mipsle)</td><td>Keenetic Giga, Ultra (KN-1810), Viva, Hero, Hopper</td></tr>
              <tr><td><code>aarch64-3.10</code></td><td>ARM64</td><td>Keenetic Peak, Ultra (KN-1811), Titan, Challenger SE</td></tr>
              <tr><td><code>armv7sf-k3.2</code></td><td>ARMv7</td><td>Keenetic Skipper, Duo, Hero 4G+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="install">Install &amp; <code>veil setup</code></h2>
        <div class="code-block">
          <div class="code-head">
            <span>SSH (Entware)</span>
            <button class="copy-btn" type="button" data-copy="opkg update && opkg install ca-bundle&#10;opkg install /tmp/veil-core_0.1.0-alpha.19_mipselsf-k3.4.ipk&#10;veil setup">Copy</button>
          </div>
          <pre><code>opkg update &amp;&amp; opkg install ca-bundle
opkg install /tmp/veil-core_0.1.0-alpha.19_mipselsf-k3.4.ipk
veil setup</code></pre>
        </div>
        <p><code>ca-bundle</code> is required for TLS certificate checks. Entware packages like <code>kmod-tun</code> are unnecessary because the router firmware itself provides <code>/dev/net/tun</code>. <code>veil setup</code> saves your key to <code>/opt/etc/veil/link.txt</code> (<code>0600</code>), configures mode and routing, downloads geodata, and starts the daemon.</p>

        <h2 id="modes">Operating modes (<code>proxy</code> vs <code>tun</code>)</h2>
        <ul>
          <li><strong>proxy</strong> (default) — runs a local SOCKS5/HTTP-CONNECT listener on <code>0.0.0.0:1080</code> without modifying routing tables.</li>
          <li><strong>tun</strong> — opens <code>/dev/net/tun</code>. Setting <code>TUN_SUBNETS='192.168.1.0/24'</code> lets <code>S99veil</code> manage policy routing in table <code>100</code> automatically while keeping RFC1918 LAN ranges direct.</li>
        </ul>

        <h2 id="conf">Reference for <code>/opt/etc/veil/veil.conf</code></h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Key</th><th>Example</th><th>Purpose</th></tr></thead>
            <tbody>
              <tr><td><code>MODE</code></td><td><code>proxy</code> / <code>tun</code></td><td>Local SOCKS5/HTTP proxy or system TUN</td></tr>
              <tr><td><code>LISTEN</code></td><td><code>0.0.0.0:1080</code></td><td>Bind address in <code>proxy</code> mode</td></tr>
              <tr><td><code>TUN_SUBNETS</code></td><td><code>192.168.1.0/24</code></td><td>LAN subnets for automatic policy routing in <code>tun</code></td></tr>
              <tr><td><code>ROUTING</code></td><td><code>rule</code> / <code>global</code></td><td>Split rules or full-tunnel routing</td></tr>
              <tr><td><code>BYPASS_GEOIP</code></td><td><code>ru,by</code></td><td>Country GeoIP codes routed direct</td></tr>
              <tr><td><code>PROXY_GEOSITE</code></td><td><code>youtube,discord</code></td><td>GeoSite categories forced through Veil</td></tr>
              <tr><td><code>BLOCK_GEOSITE</code></td><td><code>category-ads-all</code></td><td>Router-wide ad blocking</td></tr>
              <tr><td><code>ENABLED</code></td><td><code>yes</code> / <code>no</code></td><td>Autostart via <code>S99veil</code> on boot</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="commands">CLI commands</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell</span>
            <button class="copy-btn" type="button" data-copy="veil status&#10;veil rules add proxy .example.com&#10;veil set ROUTING=rule&#10;veil geodata update&#10;veil doctor&#10;veil logs -f&#10;veil restart">Copy</button>
          </div>
          <pre><code>veil status                         <span class="c"># tunnel, routing, and geodata status</span>
veil rules add proxy .example.com   <span class="c"># append rule to /opt/etc/veil/rules.txt</span>
veil set ROUTING=rule               <span class="c"># update parameter in veil.conf</span>
veil geodata update                 <span class="c"># update geoip.dat and geosite.dat</span>
veil doctor                         <span class="c"># test transport reachability from router</span>
veil logs -f                        <span class="c"># follow /opt/var/log/veil.log</span>
veil restart                        <span class="c"># apply configuration changes</span></code></pre>
        </div>
      `
    },

    keys: {
      group: { ru: "Настройка", en: "Configuration" },
      title: { ru: "Ключи, QR и подписки", en: "Keys, QR, and subscriptions" },
      lead: {
        ru: "Импорт ссылок veil://, перенос ключа с ПК на телефон и работа со списками подписок.",
        en: "Importing veil:// links, desktop-to-mobile QR transfer, and managing server subscriptions."
      },
      ru: `
        <h2 id="import">Импорт одиночной ссылки</h2>
        <p>Откройте <code>Servers → Add server</code> (или мастер первого запуска) и вставьте строку <code>veil://…</code>. Поле проверяет формат ссылки мгновенно. На роутере Entware ключ хранится в <code>/opt/etc/veil/link.txt</code> с правами <code>600</code>.</p>

        <h2 id="qr">Перенос по QR-коду</h2>
        <ol>
          <li>На компьютере (или другом телефоне с уже добавленным профилем) откройте <code>Servers</code> → меню сервера (<code>⋮</code>) → <strong>Show QR</strong>.</li>
          <li>На новом телефоне откройте <code>Servers → Add server → Scan a QR code</code> (или <code>Scan QR</code> при первом запуске) и наведите камеру на экран.</li>
          <li>Закройте QR-код сразу после сканирования.</li>
        </ol>
        <div class="doc-note">
          <span class="doc-note-label">Важно</span>
          QR-код содержит ту же ссылку доступа вместе с приватным ключом. Показывайте его только своему устройству и не сохраняйте в публичных переписках.
        </div>

        <h2 id="subs">Подписки и выбор сервера</h2>
        <p>Если администратор выдал URL подписки (<code>https://…</code>), добавьте его через <code>Servers → Add subscription</code>:</p>
        <ul>
          <li><strong>Choose a server</strong> — раскрывает список узлов с именами и адресами; выбранный сервер применяется сразу (при поднятом туннеле происходит однократное переподключение на 1–2 с).</li>
          <li><strong>Устойчивый выбор</strong> — при обновлении подписки клиент продолжает держаться за выбранный вами сервер, даже если порядок строк изменился.</li>
          <li><strong>Refresh now</strong> в меню карточки (<code>⋮</code>) — принудительно обновляет список серверов.</li>
        </ul>

        <h2 id="slots">Лимит устройств (до 8 на ключ)</h2>
        <p>Каждое устройство запоминает выданный ему внутренний адрес в туннеле и запрашивает его же при смене сети или перезапуске. Потолок — 8 одновременных устройств на одну ссылку; сверх лимита сервер молча отклоняет подключение.</p>
      `,
      en: `
        <h2 id="import">Importing a single link</h2>
        <p>Open <code>Servers → Add server</code> (or the onboarding wizard) and paste your <code>veil://…</code> string. The input validates link syntax immediately. On Entware routers, the key lives in <code>/opt/etc/veil/link.txt</code> with <code>0600</code> permissions.</p>

        <h2 id="qr">QR transfer</h2>
        <ol>
          <li>On a device that already has the profile, open <code>Servers</code> → server menu (<code>⋮</code>) → <strong>Show QR</strong>.</li>
          <li>On your phone, tap <code>Servers → Add server → Scan a QR code</code> (or <code>Scan QR</code> during first run) and point the camera at the screen.</li>
          <li>Close the QR dialog immediately once scanned.</li>
        </ol>
        <div class="doc-note">
          <span class="doc-note-label">Important</span>
          A QR code encodes the complete access link and private key. Display it only to your own device.
        </div>

        <h2 id="subs">Subscriptions &amp; server selection</h2>
        <p>If your operator provided a subscription URL (<code>https://…</code>), add it via <code>Servers → Add subscription</code>:</p>
        <ul>
          <li><strong>Choose a server</strong> — expands the server list; switching servers while connected triggers a single 1–2s reconnect.</li>
          <li><strong>Persistent selection</strong> — refreshing a subscription keeps your selected node even if the server list order changes.</li>
          <li><strong>Refresh now</strong> inside the card menu (<code>⋮</code>) fetches the latest list manually.</li>
        </ul>

        <h2 id="slots">Concurrent device cap (up to 8)</h2>
        <p>Each device remembers its assigned tunnel address across restarts and network changes. Up to 8 devices can share one key simultaneously; connections beyond 8 are silently ignored by the server.</p>
      `
    },

    routing: {
      group: { ru: "Настройка", en: "Configuration" },
      title: { ru: "Решите, что идёт через Veil", en: "Decide what goes through Veil" },
      lead: {
        ru: "Режимы Rule и Global, автоматические базы GeoIP/GeoSite, пользовательские правила, Per-app и блокировка рекламы.",
        en: "Rule vs Global modes, automatic GeoIP/GeoSite databases, custom rules, Per-app exclusions, and ad blocking."
      },
      ru: `
        <h2 id="modes">Режимы Rule и Global</h2>
        <ul>
          <li><strong>Rule</strong> — применяет правила маршрутизации: локальные сети, выбранные страны (например, пресеты обхода <code>RU</code> / <code>BY</code> / <code>KZ</code>) и исключения идут напрямую, а остальные или целевые ресурсы — через Veil.</li>
          <li><strong>Global</strong> — направляет весь трафик устройства через туннель Veil (за исключением локальных адресов и заблокированных доменов).</li>
        </ul>

        <h2 id="geodata">Автоматические базы GeoIP и GeoSite</h2>
        <p>Клиент автоматически скачивает и обновляет базы <code>geoip.dat</code> и <code>geosite.dat</code>. Если прямой доступ к источнику баз ограничен, ядро подтягивает обновления сразу после поднятия туннеля через защищённый канал.</p>

        <h2 id="custom-rules">Пользовательские правила</h2>
        <p>В разделе <code>Rules</code> (и в файле <code>/opt/etc/veil/rules.txt</code> на роутере) можно задавать правила по доменам, суффиксам и подсетям CIDR с действиями <code>proxy</code>, <code>direct</code> или <code>block</code>:</p>
        <div class="code-block">
          <div class="code-head">
            <span>rules.txt</span>
            <button class="copy-btn" type="button" data-copy="direct 192.168.0.0/16&#10;direct .local&#10;proxy .example.com&#10;block ads.example.net">Копировать</button>
          </div>
          <pre><code>direct 192.168.0.0/16
direct .local
proxy .example.com
block ads.example.net</code></pre>
        </div>

        <h2 id="per-app">Исключения по приложениям (Per-app) и реклама</h2>
        <ul>
          <li><strong>Per-app (Android):</strong> откройте <code>Settings → Per-app → Choose apps</code>, отметьте локальные сервисы и банковские приложения, которым нужен прямой IP, и нажмите <code>Apply</code>.</li>
          <li><strong>Блокировка рекламы:</strong> включается отдельно в <code>Rules</code> (категория <code>category-ads-all</code>).</li>
        </ul>
      `,
      en: `
        <h2 id="modes">Rule and Global modes</h2>
        <ul>
          <li><strong>Rule</strong> — applies routing rules: LAN ranges, regional bypass presets (such as <code>RU</code> / <code>BY</code> / <code>KZ</code>), and direct exceptions stay local while targeted or foreign traffic enters Veil.</li>
          <li><strong>Global</strong> — sends all device traffic through the Veil tunnel (except LAN and explicitly blocked domains).</li>
        </ul>

        <h2 id="geodata">Automatic GeoIP &amp; GeoSite updates</h2>
        <p>Clients manage <code>geoip.dat</code> and <code>geosite.dat</code> automatically. If direct access to the database mirror is blocked, the core downloads updates through the tunnel once connected.</p>

        <h2 id="custom-rules">Custom rules</h2>
        <p>Under <code>Rules</code> (or <code>/opt/etc/veil/rules.txt</code> on routers), define domain, suffix, or CIDR rules mapped to <code>proxy</code>, <code>direct</code>, or <code>block</code>:</p>
        <div class="code-block">
          <div class="code-head">
            <span>rules.txt</span>
            <button class="copy-btn" type="button" data-copy="direct 192.168.0.0/16&#10;direct .local&#10;proxy .example.com&#10;block ads.example.net">Copy</button>
          </div>
          <pre><code>direct 192.168.0.0/16
direct .local
proxy .example.com
block ads.example.net</code></pre>
        </div>

        <h2 id="per-app">Per-app exclusions &amp; ad blocking</h2>
        <ul>
          <li><strong>Per-app (Android):</strong> open <code>Settings → Per-app → Choose apps</code>, pick local services or banking apps that must stay direct, and tap <code>Apply</code>.</li>
          <li><strong>Ad blocking:</strong> toggle <code>category-ads-all</code> independently in <code>Rules</code>.</li>
        </ul>
      `
    },

    capture: {
      group: { ru: "Настройка", en: "Configuration" },
      title: { ru: "System Proxy или TUN", en: "System Proxy or TUN" },
      lead: {
        ru: "Сравнение режимов захвата трафика в Windows, безопасное сосуществование с другими прокси и Kill Switch.",
        en: "Comparing Windows traffic capture modes, safe coexistence with other proxies, and Kill Switch."
      },
      ru: `
        <h2 id="compare">Сравнение режимов</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Характеристика</th><th>System Proxy</th><th>TUN</th></tr></thead>
            <tbody>
              <tr><td>Права администратора</td><td>Не нужны</td><td>Нужны (запрос UAC)</td></tr>
              <tr><td>Браузеры и HTTP/SOCKS-приложения</td><td>Да</td><td>Да</td></tr>
              <tr><td>UDP, игры, весь системный трафик</td><td>Частично</td><td>Да (полный IPv4 + UDP)</td></tr>
              <tr><td>Kill Switch</td><td>Нет (маршруты не меняются)</td><td>Да (<code>Block traffic when the tunnel drops</code>)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="coexistence">Если уже работает другой прокси</h2>
        <p>Многие клиенты держат системный прокси Windows занятым. Veil <strong>не перезатирает его молча</strong>: при нажатии <code>Connect</code> на главном экране появится карточка выбора:</p>
        <ul>
          <li><strong>Replace it with Veil</strong> — временно занять системный прокси. Прежний адрес сохраняется, список исключений пользователя не трогается, а при остановке или выходе из Veil настройки возвращаются как были.</li>
          <li><strong>Use TUN instead</strong> — перевести захват на виртуальный сетевой интерфейс. Если клиент запущен без прав администратора, кнопка <code>Restart as administrator</code> сама перезапустит Veil с запросом UAC.</li>
        </ul>

        <h2 id="kill-switch">Kill Switch в Windows</h2>
        <p>Переключатель <code>Settings → Capture → Block traffic when the tunnel drops</code> доступен в режиме <code>TUN</code>. Когда он включён, на время активного сеанса политика исходящих подключений Windows запрещает трафик в обход туннеля при неожиданном обрыве связи.</p>
      `,
      en: `
        <h2 id="compare">Mode comparison</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Feature</th><th>System Proxy</th><th>TUN</th></tr></thead>
            <tbody>
              <tr><td>Administrator rights</td><td>Not required</td><td>Required (UAC elevation)</td></tr>
              <tr><td>Browsers &amp; proxy-aware apps</td><td>Yes</td><td>Yes</td></tr>
              <tr><td>UDP, games &amp; all system traffic</td><td>Partial</td><td>Yes (full IPv4 + UDP)</td></tr>
              <tr><td>Kill Switch</td><td>No (routes untouched)</td><td>Yes (<code>Block traffic when the tunnel drops</code>)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="coexistence">Coexistence with other proxies</h2>
        <p>If another application already holds the Windows system proxy, Veil <strong>never overwrites it silently</strong>. Connecting displays two clear choices:</p>
        <ul>
          <li><strong>Replace it with Veil</strong> — temporarily takes over the system proxy while preserving your bypass list and restoring the previous proxy on disconnect or exit.</li>
          <li><strong>Use TUN instead</strong> — captures traffic via a virtual interface. If launched without elevation, <code>Restart as administrator</code> relaunches Veil cleanly via UAC.</li>
        </ul>

        <h2 id="kill-switch">Windows Kill Switch</h2>
        <p>Enable <code>Settings → Capture → Block traffic when the tunnel drops</code> when using <code>TUN</code>. It configures Windows outbound policy during the session so packets cannot leak outside the tunnel if connectivity drops.</p>
      `
    },

    server: {
      group: { ru: "Эксплуатация", en: "Operations" },
      title: { ru: "Запустите свой сервер Veil", en: "Run your own Veil server" },
      lead: {
        ru: "Полная инструкция оператора: подготовка узла, systemd-юнит, управление пользователями, квоты и лимиты скорости.",
        en: "Operator guide: host preparation, systemd service, user provisioning, quotas, and rate limits."
      },
      ru: `
        <h2 id="req">Требования и свойства</h2>
        <ul>
          <li><strong>Платформа:</strong> Linux amd64 / arm64 (статический бинарь без внешних библиотек; версия Windows предназначена для локального стенда).</li>
          <li><strong>Ресурсы:</strong> от 1 vCPU и 512 МБ RAM на десятки одновременных сессий.</li>
          <li><strong>Ядро:</strong> <code>/dev/net/tun</code>, <code>iptables</code>, <code>ip</code>, права <code>root</code> или <code>CAP_NET_ADMIN</code>.</li>
          <li><strong>Без БД и телеметрии:</strong> всё состояние хранится в трёх JSON-файлах в <code>/etc/veil</code> (права каталога <code>0700</code>); сервер не делает исходящих служебных звонков.</li>
        </ul>

        <h2 id="init">Установка и инициализация</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell (root)</span>
            <button class="copy-btn" type="button" data-copy="sha256sum -c SHA256SUMS --ignore-missing&#10;install -m 0755 veil-server-0.1.0-alpha.19-linux-amd64 /usr/local/bin/veil-server&#10;mkdir -p /etc/veil && chmod 700 /etc/veil&#10;veil-server init -dir /etc/veil -endpoint 203.0.113.10:56000 -name first">Копировать</button>
          </div>
          <pre><code>sha256sum -c SHA256SUMS --ignore-missing
install -m 0755 veil-server-0.1.0-alpha.19-linux-amd64 /usr/local/bin/veil-server
mkdir -p /etc/veil &amp;&amp; chmod 700 /etc/veil

veil-server init -dir /etc/veil \
  -endpoint 203.0.113.10:56000 \
  -name first</code></pre>
        </div>

        <h2 id="systemd">Служба <code>systemd</code></h2>
        <div class="code-block">
          <div class="code-head">
            <span>/etc/systemd/system/veil.service</span>
            <button class="copy-btn" type="button" data-copy="[Unit]&#10;Description=Veil Server&#10;After=network-online.target&#10;Wants=network-online.target&#10;&#10;[Service]&#10;Type=simple&#10;ExecStart=/usr/local/bin/veil-server run -dir /etc/veil&#10;Restart=on-failure&#10;RestartSec=3&#10;LimitNOFILE=65536&#10;&#10;[Install]&#10;WantedBy=multi-user.target">Копировать</button>
          </div>
          <pre><code>[Unit]
Description=Veil Server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/local/bin/veil-server run -dir /etc/veil
Restart=on-failure
RestartSec=3
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target</code></pre>
        </div>
        <div class="code-block">
          <div class="code-head">
            <span>Firewall &amp; Service</span>
            <button class="copy-btn" type="button" data-copy="ufw allow 56000/udp && ufw allow 56000/tcp&#10;systemctl daemon-reload&#10;systemctl enable --now veil.service&#10;systemctl status veil.service --no-pager">Копировать</button>
          </div>
          <pre><code>ufw allow 56000/udp &amp;&amp; ufw allow 56000/tcp
systemctl daemon-reload
systemctl enable --now veil.service
systemctl status veil.service --no-pager</code></pre>
        </div>

        <h2 id="users">Пользователи, квоты и лимиты скорости</h2>
        <p>Все изменения в каталоге данных автоматически подхватываются работающим сервером без перезапуска и без разрыва активных сессий:</p>
        <div class="code-block">
          <div class="code-head">
            <span>User management</span>
            <button class="copy-btn" type="button" data-copy="veil-server user add -dir /etc/veil -name alice&#10;veil-server user list -dir /etc/veil&#10;veil-server user stats -dir /etc/veil&#10;veil-server user quota -dir /etc/veil -name alice -bytes 107374182400&#10;veil-server user rate -dir /etc/veil -name alice -bps 12500000&#10;veil-server user revoke -dir /etc/veil -name alice">Копировать</button>
          </div>
          <pre><code>veil-server user add -dir /etc/veil -name alice
veil-server user list -dir /etc/veil
veil-server user stats -dir /etc/veil
veil-server user quota -dir /etc/veil -name alice -bytes 107374182400
veil-server user rate -dir /etc/veil -name alice -bps 12500000
veil-server user revoke -dir /etc/veil -name alice</code></pre>
        </div>
        <p>Значение <code>0</code> снимает лимит квоты или скорости. При исчерпании квоты активная сессия отзывается автоматически, а новые попытки подключения с этим ключом отклоняются молча.</p>
      `,
      en: `
        <h2 id="req">Requirements &amp; architecture</h2>
        <ul>
          <li><strong>Platform:</strong> Linux amd64 / arm64 static binary with zero runtime dependencies (Windows build is provided for local staging).</li>
          <li><strong>Resources:</strong> 1 vCPU and 512 MB RAM minimum for dozens of concurrent sessions.</li>
          <li><strong>Kernel:</strong> <code>/dev/net/tun</code>, <code>iptables</code>, <code>ip</code>, and <code>root</code> or <code>CAP_NET_ADMIN</code>.</li>
          <li><strong>Zero DB &amp; zero telemetry:</strong> state resides in three local JSON files inside <code>/etc/veil</code> (<code>0700</code>); the server makes no outbound phone-home calls.</li>
        </ul>

        <h2 id="init">Install &amp; initialize</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell (root)</span>
            <button class="copy-btn" type="button" data-copy="sha256sum -c SHA256SUMS --ignore-missing&#10;install -m 0755 veil-server-0.1.0-alpha.19-linux-amd64 /usr/local/bin/veil-server&#10;mkdir -p /etc/veil && chmod 700 /etc/veil&#10;veil-server init -dir /etc/veil -endpoint 203.0.113.10:56000 -name first">Copy</button>
          </div>
          <pre><code>sha256sum -c SHA256SUMS --ignore-missing
install -m 0755 veil-server-0.1.0-alpha.19-linux-amd64 /usr/local/bin/veil-server
mkdir -p /etc/veil &amp;&amp; chmod 700 /etc/veil

veil-server init -dir /etc/veil \
  -endpoint 203.0.113.10:56000 \
  -name first</code></pre>
        </div>

        <h2 id="systemd"><code>systemd</code> service unit</h2>
        <div class="code-block">
          <div class="code-head">
            <span>/etc/systemd/system/veil.service</span>
            <button class="copy-btn" type="button" data-copy="[Unit]&#10;Description=Veil Server&#10;After=network-online.target&#10;Wants=network-online.target&#10;&#10;[Service]&#10;Type=simple&#10;ExecStart=/usr/local/bin/veil-server run -dir /etc/veil&#10;Restart=on-failure&#10;RestartSec=3&#10;LimitNOFILE=65536&#10;&#10;[Install]&#10;WantedBy=multi-user.target">Copy</button>
          </div>
          <pre><code>[Unit]
Description=Veil Server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/local/bin/veil-server run -dir /etc/veil
Restart=on-failure
RestartSec=3
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target</code></pre>
        </div>
        <div class="code-block">
          <div class="code-head">
            <span>Firewall &amp; Service</span>
            <button class="copy-btn" type="button" data-copy="ufw allow 56000/udp && ufw allow 56000/tcp&#10;systemctl daemon-reload&#10;systemctl enable --now veil.service&#10;systemctl status veil.service --no-pager">Copy</button>
          </div>
          <pre><code>ufw allow 56000/udp &amp;&amp; ufw allow 56000/tcp
systemctl daemon-reload
systemctl enable --now veil.service
systemctl status veil.service --no-pager</code></pre>
        </div>

        <h2 id="users">Users, quotas &amp; rate limits</h2>
        <p>Changes in <code>/etc/veil</code> hot-reload onto the running server without restarting or dropping active sessions:</p>
        <div class="code-block">
          <div class="code-head">
            <span>User management</span>
            <button class="copy-btn" type="button" data-copy="veil-server user add -dir /etc/veil -name alice&#10;veil-server user list -dir /etc/veil&#10;veil-server user stats -dir /etc/veil&#10;veil-server user quota -dir /etc/veil -name alice -bytes 107374182400&#10;veil-server user rate -dir /etc/veil -name alice -bps 12500000&#10;veil-server user revoke -dir /etc/veil -name alice">Copy</button>
          </div>
          <pre><code>veil-server user add -dir /etc/veil -name alice
veil-server user list -dir /etc/veil
veil-server user stats -dir /etc/veil
veil-server user quota -dir /etc/veil -name alice -bytes 107374182400
veil-server user rate -dir /etc/veil -name alice -bps 12500000
veil-server user revoke -dir /etc/veil -name alice</code></pre>
        </div>
        <p>Setting <code>0</code> disables a quota or rate limit. Once a user exceeds their quota, active sessions are revoked and subsequent connection attempts are silently dropped.</p>
      `
    },

    updates: {
      group: { ru: "Эксплуатация", en: "Operations" },
      title: { ru: "Проверьте скачанный файл", en: "Verify the downloaded file" },
      lead: {
        ru: "Сравните SHA256 скачанного файла с записью в SHA256SUMS для того же выпуска.",
        en: "Compare the SHA256 digest of your download against SHA256SUMS from the same release."
      },
      ru: `
        <h2 id="windows-sha">Проверка в Windows (PowerShell)</h2>
        <p>Вычислите хеш и сверьте строку с записью для этого же имени файла в <code>SHA256SUMS</code>:</p>
        <div class="code-block">
          <div class="code-head">
            <span>PowerShell</span>
            <button class="copy-btn" type="button" data-copy="Get-FileHash -Algorithm SHA256 .\veil-0.1.0-alpha.19-setup.exe">Копировать</button>
          </div>
          <pre><code>Get-FileHash -Algorithm SHA256 .\veil-0.1.0-alpha.19-setup.exe</code></pre>
        </div>

        <h2 id="linux-sha">Проверка в Linux</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell</span>
            <button class="copy-btn" type="button" data-copy="sha256sum -c SHA256SUMS --ignore-missing">Копировать</button>
          </div>
          <pre><code>sha256sum -c SHA256SUMS --ignore-missing</code></pre>
        </div>
        <div class="doc-note">
          <span class="doc-note-label">Важно</span>
          Если сумма не совпадает — удалите файл и скачайте его заново из этого же выпуска. Убедитесь, что имя файла соответствует точному тегу релиза.
        </div>

        <h2 id="auto-update">Обновление клиентов и роутеров</h2>
        <ul>
          <li><strong>Windows и Android:</strong> клиенты проверяют новые выпуски в публичном репозитории релизов и предлагают обновление внутри приложения. Установка поверх сохраняет профили и правила.</li>
          <li><strong>Entware:</strong> файлы <code>/opt/etc/veil/veil.conf</code> и <code>rules.txt</code> защищены через <code>conffiles</code>, поэтому обновление пакета <code>opkg upgrade</code> не затирает ваши настройки.</li>
        </ul>
      `,
      en: `
        <h2 id="windows-sha">Verify on Windows (PowerShell)</h2>
        <p>Compute the digest and compare it with the matching filename entry in <code>SHA256SUMS</code>:</p>
        <div class="code-block">
          <div class="code-head">
            <span>PowerShell</span>
            <button class="copy-btn" type="button" data-copy="Get-FileHash -Algorithm SHA256 .\veil-0.1.0-alpha.19-setup.exe">Copy</button>
          </div>
          <pre><code>Get-FileHash -Algorithm SHA256 .\veil-0.1.0-alpha.19-setup.exe</code></pre>
        </div>

        <h2 id="linux-sha">Verify on Linux</h2>
        <div class="code-block">
          <div class="code-head">
            <span>Shell</span>
            <button class="copy-btn" type="button" data-copy="sha256sum -c SHA256SUMS --ignore-missing">Copy</button>
          </div>
          <pre><code>sha256sum -c SHA256SUMS --ignore-missing</code></pre>
        </div>
        <div class="doc-note">
          <span class="doc-note-label">Important</span>
          If the checksum does not match, delete the file and re-download it from the same release.
        </div>

        <h2 id="auto-update">Upgrading clients &amp; routers</h2>
        <ul>
          <li><strong>Windows &amp; Android:</strong> clients notify you when a newer release is published. Installing over an existing version keeps profiles and rules intact.</li>
          <li><strong>Entware:</strong> <code>/opt/etc/veil/veil.conf</code> and <code>rules.txt</code> are preserved across package upgrades via <code>conffiles</code>.</li>
        </ul>
      `
    },

    troubleshooting: {
      group: { ru: "Эксплуатация", en: "Operations" },
      title: { ru: "Устранение неполадок", en: "Troubleshooting" },
      lead: {
        ru: "Быстрая диагностика типовых проблем на клиентах, роутерах и сервере.",
        en: "Diagnosing common issues on clients, routers, and servers."
      },
      ru: `
        <h2 id="matrix">Справочник симптомов</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Симптом</th><th>Причина</th><th>Решение</th></tr></thead>
            <tbody>
              <tr><td><code>handshake timeout</code></td><td>Рассинхрон часов, превышен лимит в 8 устройств, квота или опечатка в ссылке</td><td>Синхронизируйте время ОС, проверьте <code>user stats</code> на сервере и перепроверьте ссылку</td></tr>
              <tr><td>Сервер не отвечает на <code>ping</code> или сканер</td><td>Штатное поведение</td><td>Сервер молча игнорирует любые неавторизованные пакеты</td></tr>
              <tr><td>Windows: <code>Access is denied</code> в TUN</td><td>Клиент запущен без прав администратора</td><td>Нажмите <code>Restart as administrator</code> или выберите <code>System proxy</code></td></tr>
              <tr><td>Windows: конфликт системного прокси</td><td>Другой прокси уже занимает WinINET</td><td>Выберите временную замену или перейдите на <code>TUN</code></td></tr>
              <tr><td>Entware: ошибка проверки сертификата</td><td>Не установлен пакет <code>ca-bundle</code></td><td>Выполните <code>opkg install ca-bundle &amp;&amp; veil restart</code></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="logs">Сбор диагностики</h2>
        <p>На Windows и Android журнал работы ядра доступен прямо под кнопкой подключения или в меню диагностики (без секретных ключей). На роутере используйте <code>veil doctor</code> и <code>veil logs -f</code>; на сервере — <code>journalctl -u veil.service -n 100</code> и <code>veil-server --version</code>.</p>
      `,
      en: `
        <h2 id="matrix">Symptom reference</h2>
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Symptom</th><th>Cause</th><th>Fix</th></tr></thead>
            <tbody>
              <tr><td><code>handshake timeout</code></td><td>Clock skew, 8-device limit reached, exhausted quota, or malformed link</td><td>Sync system clock, check <code>user stats</code> on server, and re-paste link</td></tr>
              <tr><td>Server ignores <code>ping</code> or port scans</td><td>Expected behavior</td><td>Veil silently drops all unauthenticated packets</td></tr>
              <tr><td>Windows: <code>Access is denied</code> in TUN</td><td>Client running without admin rights</td><td>Click <code>Restart as administrator</code> or switch to <code>System proxy</code></td></tr>
              <tr><td>Windows: system proxy conflict</td><td>Another proxy already holds WinINET</td><td>Choose temporary replacement or switch to <code>TUN</code></td></tr>
              <tr><td>Entware: x509 unknown authority</td><td>Missing <code>ca-bundle</code> package</td><td>Run <code>opkg install ca-bundle &amp;&amp; veil restart</code></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="logs">Collecting diagnostics</h2>
        <p>On Windows and Android, live core logs are visible on the Home screen. On routers run <code>veil doctor</code> and <code>veil logs -f</code>; on servers check <code>journalctl -u veil.service -n 100</code> along with <code>veil-server --version</code>.</p>
      `
    }
  };

  let currentDoc = "getting-started";
  let lastTriggerEl = null;

  function lang() {
    return (window.VeilSite && window.VeilSite.getLang()) || "en";
  }

  function renderArticle(id) {
    if (!DOCS[id]) id = "getting-started";
    currentDoc = id;
    const l = lang();
    const doc = DOCS[id];
    const article = document.getElementById("docs-article");
    if (!article) return;

    const idx = ORDER.indexOf(id);
    const nextId = idx >= 0 && idx + 1 < ORDER.length ? ORDER[idx + 1] : null;
    const nextHtml = nextId
      ? `<div class="doc-next"><span>${l === "ru" ? "Далее по сценарию" : "Next step"}</span><a class="text-link" href="#${nextId}">${DOCS[nextId].title[l]} →</a></div>`
      : "";

    article.innerHTML = `
      <div class="doc-breadcrumbs">${l === "ru" ? "Документация" : "Documentation"} / ${doc.group[l]}</div>
      <h1>${doc.title[l]}</h1>
      <p class="doc-lead">${doc.lead[l]}</p>
      <details class="docs-toc-mobile" id="toc-mobile">
        <summary>${l === "ru" ? "На этой странице" : "On this page"}</summary>
        <ul class="toc-list" id="toc-mobile-list" style="margin-top:10px"></ul>
      </details>
      ${doc[l]}
      ${nextHtml}
    `;

    document.querySelectorAll(".docs-nav-link").forEach((btn) => {
      if (btn.dataset.doc === id) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    const headings = Array.from(article.querySelectorAll("h2[id], h3[id]"));
    const tocHtml = headings.map((h) => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join("");
    const tocList = document.getElementById("toc-list");
    const tocMob = document.getElementById("toc-mobile-list");
    if (tocList) tocList.innerHTML = tocHtml;
    if (tocMob) tocMob.innerHTML = tocHtml;

    if (window.location.hash !== `#${id}`) {
      history.replaceState(null, "", `#${id}`);
    }
  }

  const dialog = document.getElementById("search-dialog");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchClose = document.getElementById("search-close");

  function openSearch(trigger) {
    if (!dialog) return;
    lastTriggerEl = trigger || document.activeElement;
    if (searchInput) {
      searchInput.value = "";
      searchInput.placeholder = lang() === "ru" ? "Поиск по документации…" : "Search documentation…";
    }
    renderSearchResults("");
    dialog.showModal();
    if (searchInput) searchInput.focus();
  }

  function closeSearch() {
    if (!dialog || !dialog.open) return;
    dialog.close();
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function expandQuery(q) {
    const terms = [q];
    Object.keys(SYNONYMS).forEach((k) => {
      if (q.includes(k)) terms.push(...SYNONYMS[k]);
    });
    return terms;
  }

  function renderSearchResults(raw) {
    if (!searchResults) return;
    const l = lang();
    const q = raw.trim().toLowerCase();

    if (!q) {
      const chips = l === "ru"
        ? ["Установка", "Импорт ключа", "Проверка SHA256", "Keenetic", "systemd"]
        : ["Install", "Import key", "SHA256", "Keenetic", "systemd"];
      searchResults.innerHTML = `<div class="search-hint-row">${chips.map((c) => `<button class="search-chip" type="button" data-q="${c}">${c}</button>`).join("")}</div>`;
      searchResults.querySelectorAll(".search-chip").forEach((ch) => {
        ch.addEventListener("click", () => {
          if (searchInput) searchInput.value = ch.dataset.q;
          renderSearchResults(ch.dataset.q);
        });
      });
      return;
    }

    const terms = expandQuery(q);
    const hits = ORDER.map((id) => {
      const d = DOCS[id];
      const plain = d[l].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const hay = `${d.title[l]} ${d.lead[l]} ${d.group[l]} ${plain}`.toLowerCase();
      const matched = terms.some((term) => hay.includes(term));
      return matched ? { id, d, plain } : null;
    }).filter(Boolean);

    if (!hits.length) {
      searchResults.innerHTML = `<p style="padding:12px;color:var(--muted);font-size:14px;margin:0">${l === "ru" ? "Ничего не найдено. Попробуйте другой запрос или выберите раздел слева." : "No matches found. Try another query or browse the sections."}</p>`;
      return;
    }

    searchResults.innerHTML = hits.map(({ id, d, plain }) => `
      <button class="search-item" type="button" data-goto="${id}">
        <div class="search-item-path">${d.group[l]}</div>
        <div class="search-item-title">${d.title[l]}</div>
        <div class="search-item-snippet">${plain.slice(0, 120)}…</div>
      </button>
    `).join("");

    searchResults.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderArticle(btn.dataset.goto);
        closeSearch();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  const searchBtn = document.getElementById("docs-search-btn");
  const searchMob = document.getElementById("docs-search-mobile");
  if (searchBtn) searchBtn.addEventListener("click", () => openSearch(searchBtn));
  if (searchMob) searchMob.addEventListener("click", () => openSearch(searchMob));
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchInput) searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
  if (dialog) {
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeSearch();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeSearch();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch(document.activeElement);
    }
  });

  const secBtn = document.getElementById("docs-sections-btn");
  const leftNav = document.getElementById("docs-left");
  if (secBtn && leftNav) {
    secBtn.addEventListener("click", () => {
      const open = leftNav.classList.toggle("open");
      secBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".docs-nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderArticle(btn.dataset.doc);
      if (leftNav) leftNav.classList.remove("open");
      if (secBtn) secBtn.setAttribute("aria-expanded", "false");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const initialHash = (window.location.hash || "").replace(/^#/, "");
  renderArticle(DOCS[initialHash] ? initialHash : "getting-started");

  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "").replace(/^#/, "");
    if (DOCS[h]) renderArticle(h);
  });

  window.addEventListener("veil:langchange", () => {
    renderArticle(currentDoc);
  });
})();
