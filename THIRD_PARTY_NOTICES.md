# Third-party notices

TransitionsPlus+ includes or depends on the following third-party software.

## fix-webm-duration 1.0.6

- Source: https://github.com/yusitnikov/fix-webm-duration
- License: MIT
- Included as: `src/vendor/fix-webm-duration.js` (converted to an ES module) and bundled into `playground/iframe.js`.

```
The MIT license

Copyright (c) 2018 Yury Sitnikov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## Adobe Express Add-on SDK and CLI

- `addOnUISdk` is loaded at runtime from Adobe (`https://new.express.adobe.com/static/add-on-sdk/sdk.js`); it is not included in this repository.
- Development tools `@adobe/ccweb-add-on-scripts` and `@types/adobe__ccweb-add-on-sdk` are installed from npm as dev dependencies and are not redistributed here. They are subject to Adobe's own terms.

## Fonts

No font files are included. The brand artwork in `marca/` was designed with Inter and Inter Display (SIL Open Font License 1.1, https://rsms.me/inter/). The `.svg` logos reference those fonts by name; install Inter to render them as designed.
