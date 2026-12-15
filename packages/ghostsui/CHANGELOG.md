# Changelog

## 2.0.0-beta.10

### Major Changes

- breaking: remove the `-rgb` css variables - use the css `color()` fn instead ([`80b1b12`](https://github.com/ghostdevv/ghostsui/commit/80b1b1272a033abe584eab5d65819ba5f67504e6))
  
  ```diff
  - color: rgba(var(--primary-rgb), 0.5);
  + color: color(from var(--primary) srgb r g b / 0.5);
  ```

### Patch Changes

- deps: remove dependency on `include-media` ([`3339e25`](https://github.com/ghostdevv/ghostsui/commit/3339e25aa1d8301177941943e121a0604828585e))

- feat: add `--font-mono` variable ([`97d7094`](https://github.com/ghostdevv/ghostsui/commit/97d7094c6b7a65fedff61f225e2c5c666c25ecd6))

## 2.0.0-beta.9

### Minor Changes

- feat: better input border ([`4b846d2`](https://github.com/ghostdevv/ghostsui/commit/4b846d20ba34f1f3c9f2a6e9685478fc989bd2fb))

- breaking: add default styles to main ([`81345ed`](https://github.com/ghostdevv/ghostsui/commit/81345ed7105969619b11b9793b07d78af5ded33b))

### Patch Changes

- fix: label input spacing includes selects ([`46509b1`](https://github.com/ghostdevv/ghostsui/commit/46509b1ee4d9ba123cf737ccf430b7818b8462a9))

- fix: ship changelog ([`4e08e07`](https://github.com/ghostdevv/ghostsui/commit/4e08e078dddd81161d440a4671d463ccfff01975))

- fix: set color-scheme to dark ([`1b573df`](https://github.com/ghostdevv/ghostsui/commit/1b573df311501efd0eeb9871db5c5a5c72f2bf40))

- chore: update homepage url ([`7954540`](https://github.com/ghostdevv/ghostsui/commit/7954540379129cd573383a416f0c40c14523093f))

## 2.0.0-beta.8

### Patch Changes

- fix: fieldset/form width should grow ([`d713b5b`](https://github.com/ghostdevv/ghostsui/commit/d713b5b9c2545bbbe3307dd45130435b86538272))

## v2.0.0-beta.7

[compare changes](https://github.com/ghostdevv/ghostsui/compare/v2.0.0-beta.6...v2.0.0-beta.7)

### 🚀 Enhancements

- Inputs have margin above them ([b555c75](https://github.com/ghostdevv/ghostsui/commit/b555c75))
- Better dialog styles ([e5c010b](https://github.com/ghostdevv/ghostsui/commit/e5c010b))
- Initial popover styles ([768be9c](https://github.com/ghostdevv/ghostsui/commit/768be9c))
- Form/fieldset labels grow to 100% width ([4d57881](https://github.com/ghostdevv/ghostsui/commit/4d57881))

### 🩹 Fixes

- Repository field ([3ce0c8c](https://github.com/ghostdevv/ghostsui/commit/3ce0c8c))

### 🏡 Chore

- Switch to changelogen and make publishing workable ([2868f7b](https://github.com/ghostdevv/ghostsui/commit/2868f7b))
- Fix release action ([7363f1d](https://github.com/ghostdevv/ghostsui/commit/7363f1d))
- Remove unused prepublish script ([54e91c9](https://github.com/ghostdevv/ghostsui/commit/54e91c9))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.6

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.5...v2.0.0-beta.6)

### 🩹 Fixes

- Prevent nested summaries in details from erroneously opening ([1b2d43b](https://github.com/ghostdevv/ghostui/commit/1b2d43b))

### 🏡 Chore

- Add prepublish script ([d8dae21](https://github.com/ghostdevv/ghostui/commit/d8dae21))
- Bump version ([5e2c1bf](https://github.com/ghostdevv/ghostui/commit/5e2c1bf))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.5

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.4...v2.0.0-beta.5)

### 🚀 Enhancements

- Add icon-chevron var ([48494a4](https://github.com/ghostdevv/ghostui/commit/48494a4))
- Details ([d5a202e](https://github.com/ghostdevv/ghostui/commit/d5a202e))

### 🏡 Chore

- Update inputs ([672acd0](https://github.com/ghostdevv/ghostui/commit/672acd0))
- Bump version ([6a748a4](https://github.com/ghostdevv/ghostui/commit/6a748a4))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.4

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.3...v2.0.0-beta.4)

### 🚀 Enhancements

- Prettier scrollbars when not on page root ([90bb0c2](https://github.com/ghostdevv/ghostui/commit/90bb0c2))

### 🏡 Chore

- Bump version ([3440ff1](https://github.com/ghostdevv/ghostui/commit/3440ff1))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.3

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.2...v2.0.0-beta.3)

### 🚀 Enhancements

- Add github style alerts styling ([693c2cd](https://github.com/ghostdevv/ghostui/commit/693c2cd))

### 🩹 Fixes

- Add a vertical margin to code blocks ([aa41b52](https://github.com/ghostdevv/ghostui/commit/aa41b52))
- Add a vertical margin to block quotes ([45a49d2](https://github.com/ghostdevv/ghostui/commit/45a49d2))

### 🏡 Chore

- Enable build in ci ([d822b9f](https://github.com/ghostdevv/ghostui/commit/d822b9f))
- Bump version ([2fec8f2](https://github.com/ghostdevv/ghostui/commit/2fec8f2))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.2

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.1...v2.0.0-beta.2)

### 🚀 Enhancements

- Overhaull code styles ([248139d](https://github.com/ghostdevv/ghostui/commit/248139d))

### 🩹 Fixes

- Update horizontal scrollbar height ([dc051bd](https://github.com/ghostdevv/ghostui/commit/dc051bd))
- License text ([32efea7](https://github.com/ghostdevv/ghostui/commit/32efea7))

### 🏡 Chore

- Remove unused ([da28dca](https://github.com/ghostdevv/ghostui/commit/da28dca))
- Enable inspector ([7d330f2](https://github.com/ghostdevv/ghostui/commit/7d330f2))
- Update formatting config ([780638a](https://github.com/ghostdevv/ghostui/commit/780638a))
- Update release action & pnpm version ([2292fa1](https://github.com/ghostdevv/ghostui/commit/2292fa1))
- Format ([7d1163d](https://github.com/ghostdevv/ghostui/commit/7d1163d))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.1

[compare changes](https://github.com/ghostdevv/ghostui/compare/v2.0.0-beta.0...v2.0.0-beta.1)

### 🚀 Enhancements

- Update icon button styles ([1cce77b](https://github.com/ghostdevv/ghostui/commit/1cce77b))
- Add muted icon option ([d97332d](https://github.com/ghostdevv/ghostui/commit/d97332d))

### 🏡 Chore

- Build ([00a0612](https://github.com/ghostdevv/ghostui/commit/00a0612))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>

## v2.0.0-beta.0

[compare changes](https://github.com/ghostdevv/ghostui/compare/v1.6.0...v2.0.0-beta.0)

### 🚀 Enhancements

- **dev:** Switch to changesets ([4579ef9](https://github.com/ghostdevv/ghostui/commit/4579ef9))
- Add dialog styles ([9afc5ad](https://github.com/ghostdevv/ghostui/commit/9afc5ad))
- Add margin to labels & labels w/inputs ([db02162](https://github.com/ghostdevv/ghostui/commit/db02162))
- Tweak <mark> element styles ([adac9a0](https://github.com/ghostdevv/ghostui/commit/adac9a0))
- Code, pre code, kbd styles ([bcfaf51](https://github.com/ghostdevv/ghostui/commit/bcfaf51))
- Theme park support ([730fe6f](https://github.com/ghostdevv/ghostui/commit/730fe6f))
- New text-grey and orange variables ([8fb59e1](https://github.com/ghostdevv/ghostui/commit/8fb59e1))
- New orange, green, and blue muted colours ([b86d05a](https://github.com/ghostdevv/ghostui/commit/b86d05a))
- New and improved button styles ([3cfc647](https://github.com/ghostdevv/ghostui/commit/3cfc647))
- Switch to fontsource ([bcc640d](https://github.com/ghostdevv/ghostui/commit/bcc640d))
- Add sr-only class ([a90a6d3](https://github.com/ghostdevv/ghostui/commit/a90a6d3))
- Add margins for text elements ([8846ac2](https://github.com/ghostdevv/ghostui/commit/8846ac2))
- Add better figure styles ([2d87781](https://github.com/ghostdevv/ghostui/commit/2d87781))
- Add code improvements ([43fa563](https://github.com/ghostdevv/ghostui/commit/43fa563))
- Overhaull inputs label styling & selects ([7832a99](https://github.com/ghostdevv/ghostui/commit/7832a99))
- Add simple fieldset styles ([45888c5](https://github.com/ghostdevv/ghostui/commit/45888c5))
- Add icon button ([8b08ab1](https://github.com/ghostdevv/ghostui/commit/8b08ab1))
- Improve cards ([41abfa5](https://github.com/ghostdevv/ghostui/commit/41abfa5))
- Add space between list items ([01f0b0c](https://github.com/ghostdevv/ghostui/commit/01f0b0c))
- Give cards secondary background ([7e791be](https://github.com/ghostdevv/ghostui/commit/7e791be))
- Only hover on card if it's interactive ([79d9da7](https://github.com/ghostdevv/ghostui/commit/79d9da7))
- Tweak radio, checkbox, and switch input ([af5c119](https://github.com/ghostdevv/ghostui/commit/af5c119))
- Apply column to fieldset ([5a4fc0a](https://github.com/ghostdevv/ghostui/commit/5a4fc0a))
- **playground:** Switchable test page ([82fd6ba](https://github.com/ghostdevv/ghostui/commit/82fd6ba))

### 🩹 Fixes

- Embed license ([8ab8e96](https://github.com/ghostdevv/ghostui/commit/8ab8e96))
- Build & add publint ([075da86](https://github.com/ghostdevv/ghostui/commit/075da86))
- Make dev mode work ([3e9f688](https://github.com/ghostdevv/ghostui/commit/3e9f688))
- Apply css variables to ::backdrop ([0d8461a](https://github.com/ghostdevv/ghostui/commit/0d8461a))
- **dev:** Add vitePreprocess ([30c787d](https://github.com/ghostdevv/ghostui/commit/30c787d))
- **build:** Add load path ([6ddb3e1](https://github.com/ghostdevv/ghostui/commit/6ddb3e1))
- ⚠️ Remove `<banner>` support ([a1d5e93](https://github.com/ghostdevv/ghostui/commit/a1d5e93))
- Label css ([367af7c](https://github.com/ghostdevv/ghostui/commit/367af7c))
- Use text grey ([48dde83](https://github.com/ghostdevv/ghostui/commit/48dde83))
- Display block ([de8e868](https://github.com/ghostdevv/ghostui/commit/de8e868))
- Ol list style of decimal ([1fb492c](https://github.com/ghostdevv/ghostui/commit/1fb492c))
- Fill outline button in ([cb36aeb](https://github.com/ghostdevv/ghostui/commit/cb36aeb))
- Don't have .anchor class ([df3841a](https://github.com/ghostdevv/ghostui/commit/df3841a))
- Re-add colour to hover on button ([60f9645](https://github.com/ghostdevv/ghostui/commit/60f9645))
- Re-add active class ([de70803](https://github.com/ghostdevv/ghostui/commit/de70803))

### 💅 Refactors

- Better monorepo structure ([2c73ad8](https://github.com/ghostdevv/ghostui/commit/2c73ad8))
- **feat:** Update playground ([79282e0](https://github.com/ghostdevv/ghostui/commit/79282e0))
- Seperate out theme & theme css ([331e674](https://github.com/ghostdevv/ghostui/commit/331e674))
- Move to scripts dir ([958e309](https://github.com/ghostdevv/ghostui/commit/958e309))
- Add \_ to filename ([5c76423](https://github.com/ghostdevv/ghostui/commit/5c76423))
- Move files around ([4c9c900](https://github.com/ghostdevv/ghostui/commit/4c9c900))

### 📖 Documentation

- Init ([3a5a9bd](https://github.com/ghostdevv/ghostui/commit/3a5a9bd))
- Update ([0eec293](https://github.com/ghostdevv/ghostui/commit/0eec293))
- Further improvements ([2ada98e](https://github.com/ghostdevv/ghostui/commit/2ada98e))
- Add note about theme park ([9d065b2](https://github.com/ghostdevv/ghostui/commit/9d065b2))
- Add monorepo info ([285f359](https://github.com/ghostdevv/ghostui/commit/285f359))

### 🏡 Chore

- Switch to pnpm ([a025504](https://github.com/ghostdevv/ghostui/commit/a025504))
- Update prettier config ([eab9d4d](https://github.com/ghostdevv/ghostui/commit/eab9d4d))
- Update build system ([bec1e91](https://github.com/ghostdevv/ghostui/commit/bec1e91))
- Add include-media ([993c680](https://github.com/ghostdevv/ghostui/commit/993c680))
- Add a build script ([fd29a38](https://github.com/ghostdevv/ghostui/commit/fd29a38))
- Update dev script ([819719a](https://github.com/ghostdevv/ghostui/commit/819719a))
- Set dialog max height ([e0dc506](https://github.com/ghostdevv/ghostui/commit/e0dc506))
- Format ([76042b2](https://github.com/ghostdevv/ghostui/commit/76042b2))
- Update text margin ([3372765](https://github.com/ghostdevv/ghostui/commit/3372765))
- Update test page ([0ce3e64](https://github.com/ghostdevv/ghostui/commit/0ce3e64))
- Simplify ([6d865a5](https://github.com/ghostdevv/ghostui/commit/6d865a5))
- Bump version ([0719183](https://github.com/ghostdevv/ghostui/commit/0719183))

#### ⚠️ Breaking Changes

- ⚠️ Remove `<banner>` support ([a1d5e93](https://github.com/ghostdevv/ghostui/commit/a1d5e93))

### ❤️ Contributors

- Willow (GHOST) <git@willow.sh>
