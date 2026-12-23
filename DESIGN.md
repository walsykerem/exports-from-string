---
version: alpha
name: exports-from-string-docs
description: "Wikipedia reference page plus minimalist hacker blog. Sharp corners, hairline rules, mono labels, underlined links, terminal code blocks. Notion Paper palette. Display type Cormorant Garamond, body Inter, mono JetBrains Mono."
colors:
  canvas: "#ffffff"
  surface: "#f7f6f3"
  ink: "#37352f"
  body: "#4f4d47"
  muted: "#6e6c68"
  primary: "#2383e2"
  primary-active: "#1a6fc1"
  link: "#1a6fc1"
  hairline: "rgba(55,53,47,0.09)"
  hairline-strong: "rgba(55,53,47,0.24)"
  success: "#0f7b3f"
  warning: "#cb6800"
  error: "#d44c47"
  on-primary: "#ffffff"
  code-bg: "#2b2a26"
  code-ink: "#f4f2ec"
  code-muted: "#a5a199"
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -1.2px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -1px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.5px
  display-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.3px
  body:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  label:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.8px
  code:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
rounded:
  xs: 0px
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  pill: 0px
  full: 0px
components:
  topbar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "0 0 1px 0 solid {colors.hairline}"
    typography: "{typography.label}"
    height: 52px
  author-chip:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    avatar: 24px square
    rounded: "{rounded.xs}"
  toc:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    border: "1px solid {colors.hairline-strong}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline-strong}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
    usedBy: "toc, infobox"
  infobox:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline-strong}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
    rows: "value links to its section anchor when one exists (Type to API, Author to Author, Runtime to Install, Dependencies to Overview)"
  heading-section:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    border: "0 0 1px 0 solid {colors.hairline-strong}"
    marker: "mono section number, {colors.muted}"
  heading-subsection:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    textTransform: uppercase
    letterSpacing: 0.8px
    textColor: "{colors.muted}"
  code-block:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
    prompt: "{colors.code-muted}"
  data-table:
    backgroundColor: transparent
    textColor: "{colors.body}"
    border: "0 0 1px 0 solid {colors.hairline} per row"
    headerTypography: "{typography.label}"
    headerTextColor: "{colors.muted}"
    rounded: "{rounded.xs}"
  text-link:
    textColor: "{colors.link}"
    hoverTextColor: "{colors.ink}"
    activeTextColor: "{colors.primary-active}"
    decoration: "underline 1px, offset 2px"
    focus: "2px solid {colors.primary-active}, offset 2px"
    usedBy: "header links, toc links, article links, infobox values, footer links"
  section-link:
    textColor: "{colors.muted}"
    hoverTextColor: "{colors.ink}"
    typography: "{typography.label}"
    content: "section number, links to the section anchor"
  chip:
    backgroundColor: transparent
    textColor: "{colors.body}"
    border: "1px solid {colors.hairline-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  chip-verified:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    border: "1px solid {colors.ink}"
  callout:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    border: "0 0 0 3px solid {colors.warning}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
  author-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline-strong}"
    rounded: "{rounded.xs}"
    padding: 16px
    avatar: 64px square
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    border: "1px solid {colors.hairline-strong} top"
    typography: "{typography.label}"
---
