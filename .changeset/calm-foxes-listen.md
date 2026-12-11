---
'@rozenite/middleware': patch
---

Fix `rozenite agent` commands failing with `Unexpected server response: 401` when the dev server reports an IPv6 loopback address (`[::1]` or `[::ffff:7f00:1]`), as Expo does when Metro listens on a dual-stack socket. The debugger connection now presents `127.0.0.1` as its origin in that case. When `REACT_NATIVE_PACKAGER_HOSTNAME` is set, an Expo dev server is given that host instead, which is the one it expects.
