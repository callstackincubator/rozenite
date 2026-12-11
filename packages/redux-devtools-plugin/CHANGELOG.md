# @rozenite/redux-devtools-plugin

## 2.8.1

### Patch Changes

- [#592](https://github.com/callstackincubator/rozenite/pull/592) [`af8af7b`](https://github.com/callstackincubator/rozenite/commit/af8af7b0db98212973acad73fbb6b0dba740c51b) Thanks [@borisyankov](https://github.com/borisyankov)! - Update the `immutable`, `lodash-es`, and `fast-uri` versions bundled into the Redux DevTools panel to releases that fix their published security advisories.

- Updated dependencies []:
  - @rozenite/agent-bridge@2.8.1
  - @rozenite/agent-shared@2.8.1
  - @rozenite/plugin-bridge@2.8.1
  - @rozenite/tools@2.8.1

## 2.8.0

### Minor Changes

- [#588](https://github.com/callstackincubator/rozenite/pull/588) [`3c485f9`](https://github.com/callstackincubator/rozenite/commit/3c485f9562a64e39daaae2b8067de9bf880cb7f3) Thanks [@borisyankov](https://github.com/borisyankov)! - Add an `actionCreators` option to the Redux DevTools enhancer. The creators you pass appear in the panel's Dispatcher, where you can fill in their arguments and dispatch them. Pass an object of creators, or an array of `{ name, func, args }` to name the arguments yourself, which is the reliable choice on Hermes.

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@2.8.0
  - @rozenite/agent-shared@2.8.0
  - @rozenite/plugin-bridge@2.8.0
  - @rozenite/tools@2.8.0

## 2.7.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@2.7.0
  - @rozenite/agent-shared@2.7.0
  - @rozenite/plugin-bridge@2.7.0
  - @rozenite/tools@2.7.0

## 2.6.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@2.6.0
  - @rozenite/agent-shared@2.6.0
  - @rozenite/plugin-bridge@2.6.0
  - @rozenite/tools@2.6.0

## 2.5.0

### Minor Changes

- [#551](https://github.com/callstackincubator/rozenite/pull/551) [`22f5e0a`](https://github.com/callstackincubator/rozenite/commit/22f5e0a5cd8a81af9ddd273066aaff230cd17c7e) Thanks [@V3RON](https://github.com/V3RON)! - The Rozenite shell, the standalone app and its window, the Vite dev host and
  the official plugin panels now share the rozenite.dev look: the crimson
  stepped mark, the near-black theme with the crimson-rose accent, square
  corners and no shadows. Network Activity and SQLite drop their own palettes
  for the shared one, the Overlay plugin's on-device slider uses the new accent,
  and plugins generated with `rozenite generate` start from the new colours.

- [#514](https://github.com/callstackincubator/rozenite/pull/514) [`b29573d`](https://github.com/callstackincubator/rozenite/commit/b29573d6296375166efb6f5edcaeb94adc4eec4d) Thanks [@hdjvieira](https://github.com/hdjvieira)! - The Redux DevTools enhancer accepts `actionsDenylist` and `actionsAllowlist`,
  matching `@redux-devtools/remote`. Filtered actions still update the state but
  are not sent to the panel, so high-frequency actions no longer push everything
  else out of the `maxAge` window.

- [#541](https://github.com/callstackincubator/rozenite/pull/541) [`56cdf09`](https://github.com/callstackincubator/rozenite/commit/56cdf098c5b3ba2bfc8c4461b1631030c9b40e7d) Thanks [@V3RON](https://github.com/V3RON)! - `list-actions` now pages with the shared agent cursor: pass the
  `page.nextCursor` of one page as `cursor` to get the next, which starts after
  the last action returned, so actions dispatched while an agent pages are
  never skipped or repeated. `offset` keeps working but is deprecated. The
  result keeps `total`, `offset` (the index of the first action returned) and
  `limit`, and gains `page`. `list-stores` declares its rows, so agents can
  project its columns with `--fields`. An invalid `list-actions` `limit` (0,
  negative or fractional) is now an error instead of being rounded up to 1 or
  down to an integer.

  `get-action-details` checks `include`: an unknown value, or a value that is
  not an array, is an error that lists the accepted ones (it was ignored).

  Default changes, each reachable through an argument:

  - `list-actions` default columns: every field → `actionId,type,timestamp,isCurrent`
    (`--fields all` brings back the rest). The CLI prints `total` with each
    page instead of the `store` summary, which the SDK result still carries.
  - `get-store-state` and `get-action-details` values: unbounded → 4 levels
    deep, 512 characters per string and 100 items per array or object, with
    cuts marked `[object(N keys)]`, `[array(N)]`, `[+N chars]`, a last
    `"[+N items]"` array item or a last `"[+N keys]": true` object entry, and
    `truncated: true`. Raise them with `maxDepth` / `maxValueLength` /
    `maxItems` (new), or read one sub-tree with `path`.
  - `get-action-details` still returns the state computed after the action by
    default, now bounded like the rest. `include` (new, default `["state"]`)
    leaves it out when given as `[]`.

### Patch Changes

- [#527](https://github.com/callstackincubator/rozenite/pull/527) [`0bc336c`](https://github.com/callstackincubator/rozenite/commit/0bc336c2c300c7307e5c0bd439aec34fc753b513) Thanks [@V3RON](https://github.com/V3RON)! - Align agent pagination limits. The console `getMessages` tool now defaults to 20 items (was 50) and caps at 100 (was 200), so SDK calls without a limit return 20 items and larger requests are capped. The Redux DevTools `list-actions` tool now defaults to 20 items (was 50) and is capped at 100 where it previously had no maximum.

- [#560](https://github.com/callstackincubator/rozenite/pull/560) [`a7985fa`](https://github.com/callstackincubator/rozenite/commit/a7985fa7876500ed5dd47bb3e61a97c75e0cfb58) Thanks [@V3RON](https://github.com/V3RON)! - The published packages no longer include development fixtures, tests and build
  configuration (such as `rozenite.config.ts`, `__tests__` and `tsconfig.json`),
  which makes installs smaller: `@rozenite/expo-atlas-plugin` alone drops from
  about 6 MB to 90 KB. Every package now lists its `CHANGELOG.md`, so changelogs
  ship. Plugins generated by `rozenite generate` get the same treatment: they
  publish only their built output, without `rozenite.config.ts`, sources, tests
  or build configuration.

- [#560](https://github.com/callstackincubator/rozenite/pull/560) [`a7985fa`](https://github.com/callstackincubator/rozenite/commit/a7985fa7876500ed5dd47bb3e61a97c75e0cfb58) Thanks [@V3RON](https://github.com/V3RON)! - Fix dev-mode bundles (Re.Pack, webpack, Rspack and Vite) failing to resolve
  `@rozenite/agent-bridge`, `@rozenite/agent-shared` and the other packages
  that publish an `exports` map: it carried a `development` condition pointing at
  TypeScript source that was not in the package. The published packages no
  longer have that condition, so these tools pick the built output in every mode.

  `rozenite build` also stops adding a `development` condition to a plugin's
  `./sdk` export and removes the `./sdk.ts` one that earlier versions wrote; a
  `development` condition you wrote yourself (any other value) is kept. If your
  `package.json` has a `publishConfig.exports`, `rozenite build` now keeps its
  managed entries (`.`, `./sdk`, `./metro`) in step with `exports`.

- Updated dependencies [[`2a72f21`](https://github.com/callstackincubator/rozenite/commit/2a72f2115eb6eda0b806fa4fcdaf5427f8b2d2c9), [`fb29800`](https://github.com/callstackincubator/rozenite/commit/fb298007eea021f23863b1b6a9534cb62d5260bf), [`f59e90b`](https://github.com/callstackincubator/rozenite/commit/f59e90b8cb63cfbe045c1768bb482424a8650cb5), [`a7985fa`](https://github.com/callstackincubator/rozenite/commit/a7985fa7876500ed5dd47bb3e61a97c75e0cfb58), [`a7985fa`](https://github.com/callstackincubator/rozenite/commit/a7985fa7876500ed5dd47bb3e61a97c75e0cfb58), [`66098f4`](https://github.com/callstackincubator/rozenite/commit/66098f4a6e07bcc8f59d246e32fc80000353b0a5), [`db452ea`](https://github.com/callstackincubator/rozenite/commit/db452ea72d78476234385e22dde7d69b52725007), [`950b806`](https://github.com/callstackincubator/rozenite/commit/950b806a31041928591d5bb60e9ab60382ac2c80)]:
  - @rozenite/agent-shared@2.5.0
  - @rozenite/agent-bridge@2.5.0
  - @rozenite/plugin-bridge@2.5.0
  - @rozenite/tools@2.5.0

## 2.4.0

### Patch Changes

- Updated dependencies [[`3c4905f`](https://github.com/callstackincubator/rozenite/commit/3c4905f9e6a46f456b8ddd1dee209353b9e96c34)]:
  - @rozenite/agent-shared@2.4.0
  - @rozenite/agent-bridge@2.4.0
  - @rozenite/plugin-bridge@2.4.0
  - @rozenite/tools@2.4.0

## 2.3.0

### Minor Changes

- [#457](https://github.com/callstackincubator/rozenite/pull/457) [`3a29044`](https://github.com/callstackincubator/rozenite/commit/3a29044d0b72354ff80cb2e044afe7d51b800348) Thanks [@V3RON](https://github.com/V3RON)! - Every official plugin now declares the integrations it supports, so a plugin that cannot work in the environment you are debugging can say so instead of loading and failing.

  Controls, Feature Flags, React Hook Form and TanStack Query import nothing from `react-native` on the device and declare every integration, Lynx included. Plugins built on native modules — SQLite, Storage, File System and Performance Monitor — declare React Native only, and so do Network Activity and Require Profiler: `react-native-web` provides no `TurboModuleRegistry` or `DevSettings`, which their device code calls. The rest use React Native APIs that do have web equivalents, and also declare Rozenite for Web.

### Patch Changes

- Updated dependencies [[`4afc448`](https://github.com/callstackincubator/rozenite/commit/4afc448f9e7dae4736155f173b7d726e31458d08), [`a1f5280`](https://github.com/callstackincubator/rozenite/commit/a1f5280e785e3db34b23b0877d52ad19c831dc88), [`c5a3cfc`](https://github.com/callstackincubator/rozenite/commit/c5a3cfc90abd6347ab0321590f7ca262896a1465), [`158f4e5`](https://github.com/callstackincubator/rozenite/commit/158f4e5406d6428e24164bdde82d459030fa7309)]:
  - @rozenite/tools@2.3.0
  - @rozenite/agent-shared@2.3.0
  - @rozenite/plugin-bridge@2.3.0
  - @rozenite/agent-bridge@2.3.0

## 2.2.0

### Patch Changes

- Updated dependencies [[`dffeda5`](https://github.com/callstackincubator/rozenite/commit/dffeda53c57f491a303108937d4b4ce68054226f), [`4f5fe74`](https://github.com/callstackincubator/rozenite/commit/4f5fe747ca0c6e93d0bf05076c7e2e2ad25fd744)]:
  - @rozenite/agent-bridge@2.2.0
  - @rozenite/plugin-bridge@2.2.0
  - @rozenite/agent-shared@2.2.0
  - @rozenite/tools@2.2.0

## 2.1.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@2.1.0
  - @rozenite/agent-shared@2.1.0
  - @rozenite/plugin-bridge@2.1.0
  - @rozenite/tools@2.1.0

## 2.0.0

### Patch Changes

- Updated dependencies [[`a57b914`](https://github.com/callstackincubator/rozenite/commit/a57b91448e6cc9b88bd987bf462f07deef6b0d55), [`fa96bb8`](https://github.com/callstackincubator/rozenite/commit/fa96bb84d53d264b1f30aa7034ec678711a2c6b1), [`476a27f`](https://github.com/callstackincubator/rozenite/commit/476a27f5532f4e35ad66feb5c9481b9396592d14)]:
  - @rozenite/agent-bridge@2.0.0
  - @rozenite/agent-shared@2.0.0
  - @rozenite/plugin-bridge@2.0.0
  - @rozenite/tools@2.0.0

## 1.13.0

### Minor Changes

- [#302](https://github.com/callstackincubator/rozenite/pull/302) [`e1e8761`](https://github.com/callstackincubator/rozenite/commit/e1e8761ebb1ff3ecaa470d2a7a5a86be7acffa5b) Thanks [@draggie](https://github.com/draggie)! - Add symbolicated Redux action traces in the Redux DevTools panel.

- [#301](https://github.com/callstackincubator/rozenite/pull/301) [`a0b62e6`](https://github.com/callstackincubator/rozenite/commit/a0b62e69a7a65a0f3a6571b3afd9453f003f972e) Thanks [@V3RON](https://github.com/V3RON)! - Add Redux state/action sanitizers and stream initial DevTools history with partial state updates to reduce large snapshot pressure.

### Patch Changes

- Updated dependencies [[`7b00844`](https://github.com/callstackincubator/rozenite/commit/7b00844e6439bb7447bc2b61519a6aa6fc1c270f)]:
  - @rozenite/agent-shared@1.13.0
  - @rozenite/agent-bridge@1.13.0
  - @rozenite/plugin-bridge@1.13.0
  - @rozenite/tools@1.13.0

## 1.12.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@1.12.0
  - @rozenite/agent-shared@1.12.0
  - @rozenite/plugin-bridge@1.12.0
  - @rozenite/tools@1.12.0

## 1.11.0

### Patch Changes

- [#290](https://github.com/callstackincubator/rozenite/pull/290) [`eb0ceae`](https://github.com/callstackincubator/rozenite/commit/eb0ceae4d8f4ee03f58884afa6083ddb5c0d0aa7) Thanks [@V3RON](https://github.com/V3RON)! - Stop sending a redundant state snapshot when the Redux DevTools panel connects. Document `maxAge` memory usage and out-of-memory risks on React Native.

- Updated dependencies []:
  - @rozenite/agent-bridge@1.11.0
  - @rozenite/agent-shared@1.11.0
  - @rozenite/plugin-bridge@1.11.0
  - @rozenite/tools@1.11.0

## 1.10.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@1.10.0
  - @rozenite/agent-shared@1.10.0
  - @rozenite/plugin-bridge@1.10.0
  - @rozenite/tools@1.10.0

## 1.9.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@1.9.0
  - @rozenite/agent-shared@1.9.0
  - @rozenite/plugin-bridge@1.9.0
  - @rozenite/tools@1.9.0

## 1.8.1

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@1.8.1
  - @rozenite/agent-shared@1.8.1
  - @rozenite/plugin-bridge@1.8.1
  - @rozenite/tools@1.8.1

## 1.8.0

### Minor Changes

- [#222](https://github.com/callstackincubator/rozenite/pull/222) [`404244b`](https://github.com/callstackincubator/rozenite/commit/404244bab0600761ed82e5a7e8072b933c46f80a) Thanks [@manapard](https://github.com/manapard)! - Add typed `./sdk` entrypoints for the official agent-enabled plugins backed by
  the same shared tool contracts used at runtime.

  These plugins now publish typed descriptor groups for `session.tools.call(...)`
  workflows, including shared public input/result types, while keeping their
  existing tool names and runtime behavior unchanged. The official agent SDK docs
  and plugin authoring guidance now also document this SDK export pattern,
  including the `network-activity` fallback note for environments without the
  built-in `network` domain.

### Patch Changes

- Updated dependencies [[`404244b`](https://github.com/callstackincubator/rozenite/commit/404244bab0600761ed82e5a7e8072b933c46f80a), [`404244b`](https://github.com/callstackincubator/rozenite/commit/404244bab0600761ed82e5a7e8072b933c46f80a)]:
  - @rozenite/agent-bridge@1.8.0
  - @rozenite/agent-shared@1.8.0
  - @rozenite/plugin-bridge@1.8.0
  - @rozenite/tools@1.8.0

## 1.7.0

### Patch Changes

- Updated dependencies [[`a826e35`](https://github.com/callstackincubator/rozenite/commit/a826e35ffadcf79b9d2f1bb033666d3b27d40752)]:
  - @rozenite/agent-bridge@1.7.0
  - @rozenite/plugin-bridge@1.7.0
  - @rozenite/tools@1.7.0

## 1.6.0

### Minor Changes

- [#200](https://github.com/callstackincubator/rozenite/pull/200) [`68e8463`](https://github.com/callstackincubator/rozenite/commit/68e8463a162a477347c9dfc48a0c3357a09f6dfe) Thanks [@V3RON](https://github.com/V3RON)! - Add agent tools for inspecting Redux state, action history, and safe store controls.

### Patch Changes

- Updated dependencies []:
  - @rozenite/agent-bridge@1.6.0
  - @rozenite/plugin-bridge@1.6.0
  - @rozenite/tools@1.6.0

## 1.5.1

### Patch Changes

- Updated dependencies []:
  - @rozenite/plugin-bridge@1.5.1
  - @rozenite/tools@1.5.1

## 1.5.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/plugin-bridge@1.5.0
  - @rozenite/tools@1.5.0

## 1.4.0

### Minor Changes

- [#183](https://github.com/callstackincubator/rozenite/pull/183) [`9ceeb53`](https://github.com/callstackincubator/rozenite/commit/9ceeb5338afa9fd8a40863c0b99b1ee6ac1f4d1e) Thanks [@V3RON](https://github.com/V3RON)! - Redux DevTools now uses Rozenite CDP/bridge messaging instead of the previous relay-based flow.

  User-facing improvements:

  - Better reliability for Redux DevTools controls in the plugin panel.
  - Works with Rozenite for Web by enabling the plugin runtime on web targets.
  - Supports naming store instances via `rozeniteDevToolsEnhancer({ name })`, making multi-store apps easier to debug.
  - Playground now demonstrates two independent Redux stores and counters for easier validation.

### Patch Changes

- Updated dependencies []:
  - @rozenite/plugin-bridge@1.4.0
  - @rozenite/tools@1.4.0

## 1.3.0

### Patch Changes

- Updated dependencies []:
  - @rozenite/plugin-bridge@1.3.0
  - @rozenite/tools@1.3.0
