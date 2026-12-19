/*
 * File: pkg/index.d.mts
 * Desc: Declares the public options, input values and instance API.
 * Deps: None.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */

export interface URLSource {
  url: string;
}

export type Palette =
  | "github"
  | "monokai"
  | "solarized"
  | "high-contrast"
  | "dracula"
  | "darcula"
  | "nord"
  | "catppuccin"
  | "catppuccin-frappe"
  | "catppuccin-macchiato"
  | "rose-pine"
  | "rose-pine-moon"
  | "gruvbox"
  | "gruvbox-material"
  | "tokyo-night"
  | "tokyo-storm"
  | "tokyo-moon"
  | "one"
  | "material"
  | "material-ocean"
  | "night-owl"
  | "synthwave"
  | "ayu"
  | "everforest"
  | "kanagawa"
  | "selenized"
  | "vscode"
  | "monokai-dimmed"
  | "discord"
  | "slack"
  | "bonyur"
  | "sakura"
  | "bubblegum"
  | "candy"
  | "rose-gold"
  | "lavender"
  | "cyberpunk"
  | "sunset"
  | "volcano"
  | "amber"
  | "terminal"
  | "paper"
  | "ink"
  | "ocean"
  | "forest"
  | "mint"
  | "ice"
  | "sepia"
  | (string & {});

export interface Difference {
  type: "equal" | "delete" | "insert";
  oldLine: number | null;
  newLine: number | null;
  oldText: string | null;
  newText: string | null;
}
export type Value = { oldText: string | URLSource; newText: string | URLSource };

export interface Options {
  /** Treat URL-shaped strings as literal content. */
  sourceType?: "auto" | "text";
  /** @default "split" */
  view?: "unified" | "split";
  /** @default true */
  lineNumbers?: boolean;
  /** Enable inline highlights within paired lines. @default true */
  highlightCharacters?: boolean;
  /** Highlight whole words within paired lines. @default false */
  highlightWords?: boolean;
  /** @default "Old" */
  oldLabel?: string;
  /** @default "New" */
  newLabel?: string;
  /** @default none */
  ignoreWhitespace?: "none" | "trim" | "all";
  /** @default 500 */
  batchSize?: number;
  /** @default true */
  animations?: boolean;
  /** @default false */
  appearAnimation?: boolean;
  /** @default true */
  toolbar?: boolean;
  /** @default true */
  credits?: boolean;
  /** @default true */
  displayContainer?: boolean;
  /** @default true */
  statusBar?: boolean;
  /** @default false */
  viewSelect?: boolean;
  /** @default true */
  loadMore?: boolean;
  /** @default Container */
  theme?: "light" | "dark" | null;
  /** @default Container or GitHub */
  palette?: Palette | null;
  /** @default Container */
  fontSize?: number | string | null;
  /** @default true */
  themeToggle?: boolean;
  /** @default true */
  fontSizeControls?: boolean;
  /** @default true */
  copyButton?: boolean;
  /** @default "regular" */
  controlsSize?: "xs" | "small" | "regular" | "large" | "xl";
  /** @default true */
  controlsCompact?: boolean;
  /** @default "top" */
  controlsPosition?: "top" | "bottom";
}

export interface Controller {
  readonly ready: Promise<boolean>;
  setOptions(changes: Options): void | Promise<boolean>;
  destroy(): void;
}

export const byDIFFviewer: {
  (host: HTMLElement, oldText: string | URLSource, newText: string | URLSource, options?: Options): Controller;
  readonly VERSION: string;
  readonly initialized: true;
  diff(oldText: string, newText: string, options?: Pick<Options, "ignoreWhitespace">): Difference[];
};
export default byDIFFviewer;

export interface Instance {
  readonly ready: Promise<boolean>;
  readonly api: Controller;
  update(value: Value, options?: Options): Promise<boolean>;
  destroy(): void;
}

/** Replaces an earlier instance on this host. Each update supplies a complete options snapshot. */
export function createInstance(host: HTMLElement, value: Value, options?: Options): Instance;
