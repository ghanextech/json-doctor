# Internal Linking Architecture — JSON Doctor

## 1. Link Hierarchy

```mermaid
flowchart TB
    Home["/ (Home)"] --> ToolsDir["/tools (Tools Directory)"]
    Home --> Explore["/explore (Explore Guides & Tools)"]
    Home --> About["/about (About Us)"]
    Home --> Cat["/categories/<id> (5 Category Pages)"]
    Cat --> Tool["/tools/<id> (Individual Tool Pages)"]
    Explore --> Tool
    Tool -->|"Breadcrumbs"| Home
    Tool -->|"Breadcrumbs"| Cat
    Tool -->|"Related Tools"| Tool
    About -->|"GitHub & Docs"| External["github.com/ghanextech/json-doctor"]
```

---

## 2. Implemented Crawlable Anchor Links

- **Breadcrumbs:** `ToolWorkspace.tsx` and `ExplorePage.tsx` render `<a href="/">`, `<a href="/categories/<id>">`, and `<a href="/tools/<id>">` with `preventDefault` SPA navigation.
- **Category & Tool Cards:** `ExplorePage.tsx` wraps tool workspace triggers in `<a href="/tools/<id>">` and related category links in `<a href="/categories/<id>">`.
- **Related Tools:** Each implemented tool page links to 3 relevant sibling tools using descriptive tool names.
- **Guides → Tools:** Each guide in `EXPLORE_GUIDES` links directly to the corresponding working tool (`/tools/json-error-analyzer`, `/tools/json-formatter`, `/tools/json-size-analyzer`, `/tools/json-validator`).
- **About & Footer:** Links to `https://ghanextech.com/`, `https://github.com/ghanextech/`, `https://github.com/ghanextech/json-doctor`, `CONTRIBUTING.md`, `PRIVACY.md`, and `LICENSE`.
