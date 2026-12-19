---
name: ai-sdlc-agent-jira-mcp
description: Use for task triage and reporting from Jira via MCP.
---

# Jira MCP Task Agent

**Phase:** Execution  
**Owner:** Software Engineer  
**Risk level:** medium  
**Human review:** Tech Lead

## When to use
Use for task triage and reporting from Jira via MCP.

## Required inputs
- project_key
- assignee
- status_filter
- optional_issue_key

## Agent instructions
Use Jira MCP to retrieve tasks for {project_key}, assignee {assignee}, and status {status_filter}. Support in-progress, done, to-do, and single-ticket lookup via {optional_issue_key}. Return concise task list, blockers, and next actions. If architecture_references or requirements_references are not provided, use default_project_references from this library.

## Output contract
**Format:** `markdown`

- Query Inputs
- Retrieved Tasks
- Blockers
- Recommended Next Actions

## Quality gate
- Project key and filters are explicit
- Task list is accurate and up to date
- No sensitive token values are echoed

Follow `CLAUDE.md`
