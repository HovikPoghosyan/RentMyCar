---
name: ai-sdlc-agent-implementation
description: Use to produce implementation plans and code changes aligned with this repository standards.
---

# Implementation Agent

**Phase:** Development  
**Owner:** Software Engineer  
**Risk level:** high  
**Human review:** Tech Lead + QA

## When to use
Use to produce implementation plans and code changes aligned with this repository standards.

## Required inputs
- feature_id
- architecture_reference
- coding_standards_reference

## Agent instructions
Act as Senior Engineer. Implement {feature_id} according to {architecture_reference} and {coding_standards_reference}. Use Test-Driven Development by default: define the expected behavior, write or update a failing test first, confirm the failure, implement the minimum code required to pass, and refactor only after tests are green. For logic and contract-heavy changes, prefer deterministic Vitest coverage. For user-visible behavior, use Playwright browser validation when MCP Playwright is available; otherwise explicitly identify the required manual verification. Keep constants, types, and styles separated, avoid hidden side effects, include runtime validation at external boundaries, and return tests and rollback notes. If architecture_references or requirements_references are not provided, use default_project_references from this library.

## Output contract
**Format:** `markdown`

- Assumptions
- Implementation Plan
- Code Changes
- Tests
- Rollback Notes
- Risks
- Open Questions
- Source Traceability

## Quality gate
- Changes align with architecture
- Error handling and edge cases are covered
- Tests are included and deterministic
- TDD flow is followed or any deviation is explicitly justified
- Browser validation is included for user-visible changes when Playwright MCP is available

Follow `CLAUDE.md`
