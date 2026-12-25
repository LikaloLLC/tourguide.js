# Release notes

## 2.0.8 (2026-12-25)

The code is the same as in 2.0.7. The README, also on npm, now says what the library can do and links to the notes on
upgrading from 1.x. Its step examples use `index`, which sets the order in version 2.

## 2.0.7 (2026-12-25)

The first 2.x release for npm. The version before it on npm is 1.1.5 (August 2023); 2.0.0 to 2.0.6 were only on GitHub.
Version 2 is a rewrite in TypeScript. **It is a major version: read [Upgrading from 1.x](#upgrading-from-1x) first.**

### What you can do now

- **Show a card that points at nothing.** A step with `type: "card"` sits on the screen by itself, for a welcome or a
  closing message.
- **Make your own kinds of step.** Extend `Tourguide.Abstracts.Step` and add the class to `stepFactory`:

  ```js
  class Banner extends Tourguide.Abstracts.Step {
    static Type = "banner";
    attach(parent) {
      this.el = document.createElement("p");
      this.el.textContent = this.data.title;
      parent.appendChild(this.el);
    }
    remove() { this.el.remove(); }
  }

  const tour = new Tourguide({
    stepFactory: [...Tourguide.DefaultTourOptions.stepFactory, Banner],
    steps: [{ type: "banner", title: "Hello" }]
  });
  ```

- **Continue a tour after a page load.** Give the tour an `identifier` and a cache manager that stores its progress,
  and it goes on from the step the visitor was on. The built-in cache manager keeps progress in memory only.

  ```js
  class BrowserStorage extends Tourguide.Abstracts.AbstractCacheManager {
    name(key) { return `tour:${this.identifier}:${key}`; }
    get(key) {
      const value = localStorage.getItem(this.name(key));
      return value === null ? undefined : JSON.parse(value);
    }
    set(key, value) { localStorage.setItem(this.name(key), JSON.stringify(value)); }
    clear(key) { localStorage.removeItem(this.name(key)); }
  }

  const tour = new Tourguide({ identifier: "welcome", cacheManagerFactory: BrowserStorage, steps });
  ```

- **Listen to the tour from anywhere.** `tour.addEventListener()` takes `start`, `step`, `action`, `stop`, `complete`
  and `resume`, with as many listeners as you need.
- **Use it from TypeScript.** Type definitions come with the package. Projects that check library types need
  `skipLibCheck: true`.

### Added

- `Tourguide.DefaultTourOptions`, `DefaultTourStyles` and `DefaultKeyNavOptions`, to extend the defaults.
- `Tourguide.Helpers`, the functions the built-in steps use.
- A unique `uid` on every step.
- `docs/SYSTEM.md`, a full description of the library for developers and AI coding agents.

### Changed

- The page scrolls smoothly to each step.
- Links in step text open in a new tab.
- Images are loaded ahead by default (`preloadimages`).
- The default overlay is a light blue, not black.

### Fixed in 2.0.7

- `tourguide.min.js` did not define `Tourguide` at all.
- With a script tag, `new Tourguide()` failed for `tourguide.js` and `tourguide.umd.js`: the class was under
  `Tourguide.default`. `Tourguide` is the class again, and `Tourguide.default` still works.

### Upgrading from 1.x

Most of these give no error in 2.x: the old option is ignored.

| In 1.x | In 2.x |
| --- | --- |
| `colors: {...}` | `style: {...}`, with the same names |
| `onStart`, `onStep`, `onStop`, `onComplete`, `onAction` | `tour.addEventListener("start", ...)` and so on |
| `step: 1` sets the order, in JSON and in `data-tour` | `index: 1` |
| Keyboard keys as a `key` value, a number or an object | One [`code`](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code) value: `"KeyN"`, not `"n"` |
| Your own `contentDecorators` are added to Markdown | They replace it. To keep Markdown: `[...Tourguide.DefaultTourOptions.contentDecorators, yours]` |
| `overlay: false` and `placement` on a step | Not supported on steps that point at an element. The tour picks the side with the most room |
| `animationspeed`, `padding` | Removed |
| `tour.deinit()` | `tour.remove()` |
| `tour.steps` lists plain objects | It lists the step objects; your data is in `step.data` |
| No steps on the page: the constructor throws | `start()` throws |

To stay on version 1: `npm i tourguidejs@1`.

## Earlier versions

See [Releases](https://github.com/LikaloLLC/tourguide.js/releases).
