---
ghostsui: major
---

breaking: remove the `-rgb` css variables - use the css `color()` fn instead

```diff
- color: rgba(var(--primary-rgb), 0.5);
+ color: color(from var(--primary) srgb r g b / 0.5);
```
