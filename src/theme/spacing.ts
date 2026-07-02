// ─── Spacing Scale (4-pt base grid) ──────────────────────────────────────────
export const Spacing = {
  /** 2pt */  half: 2,
  /** 4pt */  xs:   4,
  /** 8pt */  sm:   8,
  /** 12pt */ md2:  12,
  /** 16pt */ md:   16,
  /** 24pt */ lg:   24,
  /** 32pt */ xl:   32,
  /** 48pt */ xxl:  48,
  /** 64pt */ xxxl: 64,

  // Legacy aliases — kept for backward compat with existing files
  one:   4,
  two:   8,
  three: 16,
  four:  24,
  five:  32,
  six:   64,
} as const;

// ─── Border Radius Scale ──────────────────────────────────────────────────────
export const Radius = {
  /** 6pt  */ xs:   6,
  /** 10pt */ sm:   10,
  /** 14pt */ md:   14,
  /** 18pt */ lg:   18,
  /** 24pt */ xl:   24,
  /** 999pt */ pill: 999,
} as const;
