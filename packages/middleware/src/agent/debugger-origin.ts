import { request as httpRequest } from 'node:http';

/**
 * How long to wait for Expo's debugger endpoint before giving up and
 * falling back. It is a request to the dev server we are already talking
 * to, so anything slower than this means the endpoint is not there.
 */
const EXPO_DEBUGGER_TIMEOUT_MS = 2000;

const formatHost = (host: string): string =>
  host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;

/**
 * The loopback host every dev server accepts as an `Origin`. It is on
 * React Native's allow-list and is Expo's default `serverBaseUrl` host.
 */
const LOOPBACK_ORIGIN_HOSTNAME = '127.0.0.1';

/**
 * `[::1]`, or an IPv4-mapped address in 127.0.0.0/8. `URL` has already
 * canonicalised the literal by the time we see it, so
 * `[::ffff:127.0.0.1]` and `[0:0:0:0:0:0:0:1]` arrive in these forms.
 */
const IPV6_LOOPBACK_HOSTNAME = /^\[(?:::1|::ffff:7f[0-9a-f]{2}:[0-9a-f]{1,4})\]$/;

/**
 * The `Origin` a debugger WebSocket must present, derived from the URL it
 * connects to.
 *
 * This is only ever right by coincidence for Expo (see
 * `fetchExpoDebuggerOrigin`), because `/json/list` builds
 * `webSocketDebuggerUrl` from the *requester's* `Host` header — ask it as
 * `localhost` and it answers `localhost`, ask it as `127.0.0.1` and it
 * answers `127.0.0.1`. It is still the right fallback: it preserves an
 * explicitly configured remote or `wss:` dev server, and React Native's
 * own middleware accepts `localhost` and `127.0.0.1`.
 *
 * It does not accept IPv6 loopback, though: its allow-list is `localhost`,
 * `127.0.0.1`, `0.0.0.0` and `[::]`, so an `Origin` of `[::1]` or
 * `[::ffff:7f00:1]` is refused with a 401. Those are what a dev server
 * listening on a dual-stack socket reports, so they are rewritten to
 * `127.0.0.1`, keeping the port.
 */
export const getDebuggerWebSocketOrigin = (webSocketDebuggerUrl: string): string => {
  const url = new URL(webSocketDebuggerUrl);
  const protocol = url.protocol === 'wss:' ? 'https:' : 'http:';

  if (IPV6_LOOPBACK_HOSTNAME.test(url.hostname)) {
    url.hostname = LOOPBACK_ORIGIN_HOSTNAME;
  }

  return `${protocol}//${url.host}`;
};

/**
 * The host Expo was told to use for its dev server URLs, which is then
 * the host of its `serverBaseUrl`. Readable here because the agent
 * session runs inside the dev server's own process.
 */
const getExpoHostnameOverride = (): string | null =>
  process.env.REACT_NATIVE_PACKAGER_HOSTNAME?.trim() || null;

type ExpoInspectorApp = {
  webSocketDebuggerUrl?: unknown;
};

const requestExpoInspectorApp = (
  host: string,
  port: number,
  appId: string,
): Promise<ExpoInspectorApp | null> => {
  const url = new URL(`http://${formatHost(host)}:${port}/_expo/debugger`);
  url.searchParams.set('appId', appId);

  return new Promise<ExpoInspectorApp | null>((resolve) => {
    // Deliberately no `Origin` header: Expo guards this route with the
    // same exact-host check it applies to the debugger socket, and that
    // check passes a request with no `Origin` at all. Sending one would
    // require already knowing the answer we are asking for.
    const req = httpRequest(url, { method: 'GET' }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        resolve(null);
        return;
      }

      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data) as ExpoInspectorApp);
        } catch {
          resolve(null);
        }
      });
    });

    req.setTimeout(EXPO_DEBUGGER_TIMEOUT_MS, () => req.destroy());
    req.once('error', () => resolve(null));
    req.end();
  });
};

/**
 * The `Origin` Expo will accept for a debugger WebSocket, or `null` when
 * the dev server is not Expo (or cannot answer).
 *
 * React Native's dev-middleware accepts any loopback spelling during the
 * upgrade, but Expo adds a second check *after* it and terminates the
 * socket unless the `Origin` host matches its own `serverBaseUrl`
 * exactly. That host is environment-dependent — `127.0.0.1` normally,
 * `REACT_NATIVE_PACKAGER_HOSTNAME` when set — so it cannot be guessed
 * from the address we happen to be using.
 *
 * `/_expo/debugger` resolves its target by querying `/json/list` through
 * `serverBaseUrl` itself, so the `webSocketDebuggerUrl` it returns
 * carries Expo's canonical host regardless of how this request is
 * addressed. That makes it an authoritative answer rather than another
 * guess.
 *
 * That held up to `@expo/cli` 58.1.15. Later versions query `/json/list`
 * through the address this request arrived on, so the host in the answer
 * says how we connected, not what `serverBaseUrl` is: `127.0.0.1`, or on
 * a dual-stack socket an IPv6 loopback address (`[::1]`,
 * `[::ffff:7f00:1]`) that no dev server accepts as an `Origin`. Two
 * things put that right. `getDebuggerWebSocketOrigin` maps IPv6 loopback
 * to `127.0.0.1`, Expo's default host. And when
 * `REACT_NATIVE_PACKAGER_HOSTNAME` is set, which is the only thing that
 * moves `serverBaseUrl` off that default, its value replaces the host of
 * the answer; on older versions the two already agree.
 *
 * Used for the `Origin` only. The route reports a single app and filters
 * to pages that support native reloads, so it is not a substitute for
 * target discovery.
 */
export const fetchExpoDebuggerOrigin = async (
  host: string,
  port: number,
  appId: string,
): Promise<string | null> => {
  if (!appId) {
    return null;
  }

  const app = await requestExpoInspectorApp(host, port, appId);

  if (!app || typeof app.webSocketDebuggerUrl !== 'string') {
    return null;
  }

  try {
    const hostnameOverride = getExpoHostnameOverride();

    if (!hostnameOverride) {
      return getDebuggerWebSocketOrigin(app.webSocketDebuggerUrl);
    }

    const url = new URL(app.webSocketDebuggerUrl);
    const protocol = url.protocol === 'wss:' ? 'https:' : 'http:';
    // Through `URL` so the host comes out the way a browser would send it.
    const origin = new URL(`${protocol}//${formatHost(hostnameOverride)}`);
    origin.port = url.port;

    return origin.origin;
  } catch {
    return null;
  }
};

/**
 * The `Origin` to present when opening a debugger WebSocket: Expo's own
 * answer when it has one, otherwise the origin implied by the target URL.
 */
export const resolveDebuggerOrigin = async (options: {
  host: string;
  port: number;
  appId: string;
  webSocketDebuggerUrl: string;
}): Promise<string> => {
  const expoOrigin = await fetchExpoDebuggerOrigin(options.host, options.port, options.appId);

  return expoOrigin ?? getDebuggerWebSocketOrigin(options.webSocketDebuggerUrl);
};
