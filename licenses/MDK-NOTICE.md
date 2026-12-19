# MDK notice

The motion token values in `styles/tokens/motion.css` are taken from the MDK by Tobias Oberpaul,
package `@tobiasoberpaul/mdk` version 0.6.0, file `dist/styles/motion.css`. MDK is not a dependency
of this package; only the values below were copied and renamed.

| MDK token                    | Design system token      | Value                                                                       |
| ---------------------------- | ------------------------ | --------------------------------------------------------------------------- |
| `--motion-duration-fast`     | `--ds-duration-fast`     | `160ms`                                                                     |
| `--motion-duration-moderate` | `--ds-duration-moderate` | `280ms`                                                                     |
| `--motion-duration-slow`     | `--ds-duration-slow`     | `420ms`                                                                     |
| `--motion-easing-standard`   | `--ds-ease-standard`     | `cubic-bezier(.42, 0, .58, 1)`                                              |
| `--motion-easing-spring`     | `--ds-ease-spring`       | `linear(0, .13 8%, .38 20%, .7 37%, .91 53%, 1.035 72%, 1.025 83%, 1 100%)` |
| `--motion-reveal-distance`   | `--ds-reveal-distance`   | `.75rem`                                                                    |
| `--motion-reveal-blur`       | `--ds-reveal-blur`       | `7px`                                                                       |

The overall approach of this package (components derived from shadcn/ui without Tailwind, semantic
`ds-*` classes, CSS custom properties as tokens, Radix primitives) is adapted from Tobias Oberpaul's
design system (MIT). It is an independent implementation, not a fork.

## MDK licence

```
MIT License

Copyright (c) 2026 TOberpaul

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
