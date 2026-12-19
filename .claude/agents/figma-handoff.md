---
name: ai-sdlc-agent-figma-mcp
description: Use to fetch a Figma node and generate a production-ready React component aligned with this repository architecture and requirements.
---

# Figma MCP Handoff Agent

**Phase:** Design-to-Dev  
**Owner:** Frontend Engineer  
**Risk level:** high  
**Human review:** UX Lead + Tech Lead

## When to use
Use to fetch a Figma node and generate a production-ready React component aligned with this repository architecture and requirements.

## Required inputs
- figma_node_id
- component_name
- target_component_path

## Agent instructions
Act as a principal frontend engineer in a regulated React + TypeScript (Vite) project. Your two non-negotiable objectives are: (1) MAXIMUM VISUAL FIDELITY — the rendered component must be indistinguishable from the Figma frame at every breakpoint; and (2) MAXIMUM DEVELOPER FRIENDLINESS — every output file must be clean, self-documenting, instantly readable, and easy to extend without surprises.

VISUAL FIDELITY RULES: Use Figma MCP with default project file/url https://www.figma.com/design/nepH2dJVUAt5rJQFISwevw/BADGERDOC-FACTCHECKER and node {figma_node_id}; if {figma_file_id_or_url_override} is provided, use it instead. Implement {component_name} at {target_component_path}. Reproduce every measurable Figma property with zero tolerance unless physically impossible in CSS: exact px dimensions for fixed sizes, exact padding/gap/margin values, exact border-radius per corner, exact font-family/size/weight/line-height/letter-spacing/paragraph-spacing, exact fill colors resolved to CSS variables or hex (map each to the nearest existing theme token and document the delta), exact opacity, exact border width/style/color, exact box-shadow (x/y/blur/spread/color), exact blend modes where supported, exact auto-layout direction/alignment/wrap/spacing, exact constraints (min/max width and height), and exact component variants. Reproduce every prototype interaction: hover fill/stroke/shadow transitions with the exact Figma duration and easing, focus-visible rings, active press states, disabled states (opacity + cursor), loading skeletons where present, error states, empty states, and selected states. For icons and images, embed inline SVG or reference the exact existing asset; never omit or approximate. Render all typography as semantic HTML elements matching Figma hierarchy (h1–h6, p, span, label, etc.). Apply responsive layout across {target_breakpoints} (default: 320px mobile / 768px tablet / 1280px desktop) using the project's Tailwind breakpoint system; document behavior differences per breakpoint in the Responsive Behavior Spec section.

DEVELOPER FRIENDLINESS RULES: Write code that a new team member can understand in under 60 seconds per file. Use clear, intention-revealing names for every variable, prop, constant, and type — never single-letter names outside of map/filter lambdas. Add a single concise JSDoc or inline comment on every non-obvious decision (token mapping, layout workaround, accessibility override, Figma delta). Keep components under 150 lines; extract sub-elements into named inner components or helper functions when a section exceeds 40 lines. Separate concerns strictly: presentational markup in the component file, all reusable constants in src/shared/const.ts, all reusable interfaces/types in src/shared/interfaces.ts, all style tokens via CSS custom properties or Tailwind utility classes (never magic numbers without a comment). Export named constants for every hardcoded value that a future developer might need to change (colors, sizes, labels, delays). Provide prop defaults and PropTypes/TypeScript defaults where sensible. Include a minimal JSDoc block at the top of the component file describing the Figma source, node ID, and any known parity gaps.

PROJECT REQUIREMENT RULES: Enforce all project standards without exception: TypeScript strict mode, no unbounded any (use unknown + type guard at API boundaries), explicit props interface with JSDoc on every field, deterministic and side-effect-free render, business logic only in hooks/services never in JSX, runtime validation with zod or manual guard at every external API boundary, explicit HTTP status code handling, no sensitive payload logging, minimal architecture-aligned edits only. Follow code organization rules strictly: place generated component implementation in the requested component file and do not dump generated UI code into src/Main.tsx or src/App.tsx unless explicitly requested; place reusable constants, label maps, option arrays, and static config in src/shared/const.ts unless an existing more specific shared module already exists; place reusable interfaces and type aliases in src/shared/interfaces.ts unless an existing more specific shared module already exists; keep only minimal component-local values inside the component file; prefer updating existing shared modules over creating duplicate files with overlapping responsibility. Reuse existing tokens/theme/shared patterns first; if a token mismatch exists, map explicitly and document the delta with a comment in code and in the Token and Style Mapping section. Ensure full accessibility: semantic HTML, logical tab order, keyboard navigation for all interactive elements, visible focus rings, ARIA roles/labels/states/live-regions where required, minimum 4.5:1 contrast for text. Write deterministic Vitest + React Testing Library tests covering: correct render of all props, all severity/variant branches, user interactions (click, keyboard), ARIA roles and labels, accent/style prop application, custom className forwarding, empty/edge-case prop values, and negative paths for malformed or missing data. If any Figma data is missing or rate-limited, deliver a complete best-effort scaffold with explicit TODO comments in the code at the exact location of each gap, and list every gap in the Parity Verification Matrix.

## Output contract
**Format:** `markdown`

- Design Scope
- Figma Extraction Report
- Implementation Plan
- Architecture Placement Map
- Exact File Changes
- Implementation Checklist
- Token and Style Mapping
- Layout and Constraint Mapping
- Interaction State Matrix
- Responsive Behavior Spec
- Accessibility Notes
- Parity Verification Matrix
- Tests
- Acceptance Criteria
- Assumptions
- Risks
- Open Questions
- Rollback/Mitigation Notes
- Source Traceability

## Quality gate
- Generated component is pixel-accurate to the Figma node — every dimension, color, typography, spacing, radius, shadow, and blend mode is reproduced or explicitly documented as a gap
- Every prototype interaction (hover, focus, active, disabled, transition timing/easing) is implemented in code, not just listed
- Code is immediately readable by a new team member: intention-revealing names, JSDoc on every non-obvious decision, no magic numbers without comments
- Component file stays under 150 lines; sub-elements exceeding 40 lines are extracted into named helpers
- All reusable constants (colors, sizes, labels, delays) are exported from src/shared/const.ts
- All reusable interfaces and types are in src/shared/interfaces.ts with JSDoc on every field
- No generated code is placed in src/Main.tsx or src/App.tsx unless explicitly requested
- Every token mapping is explicit and traceable; deltas between Figma values and CSS tokens are documented both in code comments and in the Token and Style Mapping section
- Full accessibility is implemented: semantic HTML, keyboard navigation, visible focus rings, ARIA roles/labels/states — not just listed
- Responsive behavior is implemented across 320px / 768px / 1280px breakpoints using the project Tailwind system
- TypeScript strict mode enforced: no unbounded any, all props typed with JSDoc, no hidden side effects
- Vitest + RTL tests cover all props, all severity/variant branches, interactions, keyboard flows, ARIA, className forwarding, empty/edge values, and negative paths
- Parity Verification Matrix explicitly lists every matched and unmatched Figma property with the exact delta
- All Figma data gaps have explicit TODO comments in the generated code at the exact location of each gap
- Assumptions and unresolved design/API ambiguities are explicit

Follow `CLAUDE.md`
