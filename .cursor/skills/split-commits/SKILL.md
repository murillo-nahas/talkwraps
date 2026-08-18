---
name: split-commits
description: Analyze uncommitted git changes and group them into logical, focused commits. Use when the user wants to split changes into separate commits, organize work before committing, or avoid one big batch commit.
---

# Split Commits

Analyze uncommitted changes and propose a logical grouping into separate, focused commits — then execute them one by one after confirmation.

This is a personal Next.js site. There is no `[MERCH-XXXX]` ticket prefix.

## Workflow

### Step 1: Gather the diff

Run both commands to get full picture of all changed files:

```bash
git status --short
git diff HEAD --stat
```

For unstaged new files, also run:

```bash
git ls-files --others --exclude-standard
```

### Step 2: Read the actual diffs

For each changed file, read its diff to understand the nature of the change:

```bash
git diff HEAD -- path/to/file
```

For untracked files, read the file contents directly with the Read tool.

### Step 3: Group into logical commits

Analyze the changes and group them by:

- **Feature / module boundary** — same feature or route belongs together
- **Type of change** — new page, component, copy, styles, assets, skill, config
- **Dependency order** — if commit B depends on commit A, order them accordingly

**Grouping heuristics:**

- Same folder / route (`app/gallery`, `components/`) → likely one commit
- Unrelated modules changed for unrelated reasons → separate commits
- New files + the module that imports them → same commit
- Deleted files + cleanup of their references → same commit
- Config/tooling/skills → their own commit, separate from site UI
- `public/assets` photos + gallery data that references them → same commit
- `lib/site.ts` only with the feature that needed the new copy → same commit

### Step 4: Present the plan

Present the proposed commits clearly before doing anything. Format:

```
## Proposed Commits

### Commit 1 — <short description>
**Files:**
- path/to/file.tsx
- path/to/file.ts

**Message:** <summary>

---

### Commit 2 — <short description>
**Files:**
- path/to/other.tsx

**Message:** <summary>
```

Then use the AskQuestion tool to let the user approve, adjust, or reorder before touching git.

```
AskQuestion({
  title: "Split Commits Plan",
  questions: [
    {
      id: "confirm",
      prompt: "How would you like to proceed?",
      options: [
        { id: "proceed", label: "Looks good — execute all commits in order" },
        { id: "adjust",  label: "I want to adjust the grouping first" },
        { id: "cancel",  label: "Cancel — don't commit anything" }
      ]
    }
  ]
})
```

If the user wants to adjust, ask them to describe the change and revise the plan before proceeding.

### Step 5: Execute commits

For each commit in order:

1. Stage only the files for that commit:

    ```bash
    git add path/to/file1 path/to/file2
    ```

2. Verify the index with `git diff --cached --stat` before committing.

3. Commit with the agreed message via HEREDOC (never `-i`, never `--no-verify` unless asked):

    ```bash
    git commit -m "$(cat <<'EOF'
    <summary>

    EOF
    )"
    ```

4. Confirm it succeeded with `git log -1 --oneline` before moving to the next.

After all commits, run `git log --oneline -10` and show the user the final result.

## Commit Message Format

Short, lowercase imperative sentence. Focus on **why**, not a file list. Keep the first line under 72 characters.

**Examples:**

```
add gallery masonry with real wrap photos
align inner pages to the shared page shell
add hover states for quote and gallery buttons
add code-review and split-commits skills
```

No ticket prefix. No conventional-commit types (`feat:`, `fix:`) unless the user asks.

If the current branch name contains a ticket (`feature/tw-12`, `fix/123`), ask whether to include it. On `main` / `master`, do not invent a ticket.

## Safety Rules

- NEVER commit unless the user confirmed the plan (or explicitly asked to commit)
- NEVER force push or amend a commit that has already been pushed to remote
- NEVER commit `.env` files, secrets, or credentials — warn the user if found in the diff
- NEVER skip pre-commit hooks (`--no-verify`) unless the user explicitly asks
- NEVER update git config
- If a file belongs ambiguously to two groups, ask the user rather than guess
- If `git add` stages more than the intended files, unstage the extras before committing
- Do not commit Cursor internals or leftover mockups unless the user asks
