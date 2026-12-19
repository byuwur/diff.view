/*
 * File: pkg/classic.d.mts
 * Desc: Declares the classic script API for TypeScript consumers.
 * Deps: ./index.mjs.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */

import type { byDIFFviewer as initialize } from "./index.mjs";

declare global {
  var byDIFFviewer: typeof initialize;
}
