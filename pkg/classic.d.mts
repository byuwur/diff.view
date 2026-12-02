import type { byDIFFviewer as initialize } from "./index.mjs";

declare global {
  var byDIFFviewer: typeof initialize;
}
