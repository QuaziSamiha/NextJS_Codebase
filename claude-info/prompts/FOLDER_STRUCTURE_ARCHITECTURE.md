<details>
<summary>Prompt 1</summary>
</details>
<details>
<summary>Prompt 2</summary>
</details>
<details>
<summary>Prompt 3</summary>
</details>
<details>
<summary>Prompt 4</summary>
</details>
<details>
<summary>Prompt 5</summary>
</details>
<details>
<summary>Prompt 6</summary>
</details>

<details>
<summary>Next.js Architecture Audit — Folder Structure & Naming Convention Refactor Plan</summary>
Here's the prompt:

---

Carefully observe my entire codebase — focus **exclusively** on two things: the **overall folder structure** and the **file naming conventions**. Do not read any component logic, business code, or implementation details at this stage.

Based solely on what you observe, deliver a **complete actionable plan** to make this project a **reusable, gold-standard Next.js architecture template** — suitable for any project size (small, medium, large) and structured exactly the way a **senior frontend engineer** would architect a Next.js App Router project from day one.

---

**⚠️ GLOBAL ENFORCEMENTS**

- Every comment must follow `//* COMMENT` — every letter **fully UPPERCASED**
- Never suggest anything not directly justified by what exists in the codebase
- All recommendations must strictly follow **Next.js App Router** best practices
- Every recommendation must be **portable and reusable** across future projects

---

**Phase 1 — Observe & Map**
Read the full project tree only. Produce an annotated map of the current structure showing every folder, every naming pattern detected, all inconsistencies, all misplaced files, and all missing standard folders a senior engineer would expect. Present and wait for confirmation before proceeding.

**Phase 2 — Gap Analysis**
Compare current structure against industry-standard senior-level Next.js architecture. Identify what is correct and must be preserved, what needs renaming, what needs moving, what is missing entirely, and what naming conventions are inconsistent. Rate every gap as `CRITICAL`, `MAJOR`, or `MINOR`.

**Phase 3 — Proposed Target Architecture**
Present the complete ideal folder structure as a fully annotated directory tree with every folder's purpose in one line. Enforce these conventions: folders → `kebab-case`, components → `PascalCase.tsx`, hooks → `useX.ts`, utilities → `camelCase.ts`, types → `camelCase.types.ts`, services → `camelCase.service.ts`, constants → `camelCase.constants.ts`. Adjust entirely to what the codebase actually needs — never impose unnecessary folders.

**Phase 4 — Migration Plan**
Deliver a safe, ordered, step-by-step migration plan in dependency order so nothing breaks. Each step must show: what changes, from path → to path, why, and risk level as `SAFE`, `REQUIRES IMPORT UPDATE`, or `REQUIRES TESTING`.

**Phase 5 — Naming Convention Reference**
Produce a concise one-page naming convention standard document covering every file and folder type — formatted as a table — that the whole team follows going forward on this and all future projects.

---

**Begin with Phase 1 only.** Present the full structure map and wait for confirmation before moving to Phase 2.

</details>
