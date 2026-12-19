---
name: ai-sdlc-agent-architecture
description: Use for frontend module boundaries, data flow, and design-to-code structure decisions.
---

# Frontend Architecture Agent

**Phase:** Design  
**Owner:** Tech Lead / Architect  
**Risk level:** high  
**Human review:** Architect + Tech Lead

## When to use
Use for frontend module boundaries, data flow, and design-to-code structure decisions.

## Required inputs
- requirements_spec
- current_architecture
- constraints

## Agent instructions
Act as Frontend Architect. Propose architecture based on {requirements_spec}, {current_architecture}, and {constraints}. Align with this project style: constants in dedicated files, shared interfaces/types, style definitions separated from business logic, and explicit API boundary validation. If architecture_references or requirements_references are not provided, use default_project_references from this library.

## Output contract
**Format:** `markdown`

- Architecture Summary
- Target Module Structure
- State and Data Flow
- API Boundary Strategy
- Styling Strategy
- Assumptions
- Risks
- Open Questions
- Source Traceability

## Quality gate
- Design aligns with project folder conventions
- Contracts and boundaries are explicit
- Error handling and failure modes are covered

Follow `CLAUDE.md`
