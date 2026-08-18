---
name: code-review
description: Review TalkWraps Next.js code for security, performance, architecture, and App Router issues. Use when reviewing pull requests, diffs, or when the user asks for a code review.
---

# Code Review

Review this Next.js (App Router) storefront. There is no NestJS or Prisma here.

## Review Focus

Prioritize:

1. **Security**: XSS, secrets on the client, unsafe `mailto`/forms, open redirects
2. **Performance**: oversized images, missing `sizes`, unnecessary `"use client"`, layout shift
3. **Architecture**: server vs client boundary, shared content in `lib/`, reusable UI
4. **Next.js / data**: App Router conventions, metadata, forms, `next/image`

## Review Checklist

Copy and track progress:

```
Review Progress:
- [ ] Security: Check for vulnerabilities
- [ ] Performance: Identify bottlenecks
- [ ] Architecture: Verify design patterns
- [ ] Code Organization: Check spacing and structure
- [ ] Next.js / data: Routes, images, forms, client boundaries
```

### Security

Check for:

- **XSS**: Unsanitized user input rendered as HTML
- **Secrets**: Env vars or keys imported into Client Components
- **Forms**: Quote form only opens mail — do not pretend it is a secure backend
- **Auth/AuthZ**: No admin area yet; flag any future unprotected mutations
- **Input validation**: Missing checks on form fields before `mailto` or future actions
- **External links**: Instagram and similar need `rel="noreferrer"`

### Performance

Look for:

- **Images**: Missing `width`/`height` or `fill` + `sizes`; huge unoptimized assets
- **Client JS**: `"use client"` on pages that could stay on the server
- **Layout shift**: Images or fonts without reserved space
- **Memory leaks**: Event listeners or `overflow` locks not cleaned up (lightbox)
- **Inefficient work**: Filters that rebuild large lists without need

### Architecture

Verify:

- **Server first**: Pages and layouts stay Server Components unless they need state
- **Shared copy**: Site data lives in `lib/site.ts`, not copied across pages
- **Single responsibility**: Header, Gallery, forms as focused components
- **DRY**: Repeated button/card styles belong in `globals.css` or a component
- **Error handling**: Forms and lightbox handle empty/error states
- **Type safety**: No `any`; props and gallery items stay typed

### Code Organization

Enforce consistent spacing and visual structure:

- **Blank line after declarations**: Empty line between variable declarations and logic
- **Blank line before returns**: Empty line before return statements (unless single-line)
- **Group related declarations**: Related `const`/`let` together, then blank line
- **Separate logical blocks**: Blank lines between distinct sections in a function
- **Prefer `undefined` over `null`** when adding new functionality

**Bad:**

```typescript
const items = galleryItems.filter((item) => item.vehicle === filter);
const selected = items[active];
if (!selected) {
  return null;
}
return <Lightbox item={selected} />;
```

**Good:**

```typescript
const items = galleryItems.filter((item) => item.vehicle === filter);
const selected = items[active];

if (!selected) {
  return undefined;
}

return <Lightbox item={selected} />;
```

### Next.js / data

Review:

- **Routing**: `app/*/page.tsx` for URLs; shared chrome only in `app/layout.tsx`
- **Metadata**: Each page exports `metadata` for title/description
- **Images**: `next/image` for files in `public/assets/`
- **Client boundary**: `"use client"` only for hover, filters, lightbox, mobile nav, forms
- **Links**: `next/link` for internal routes (prefetch); `<a>` for tel/mailto/external
- **No Prisma**: Do not suggest Prisma/`$transaction`. Future contact backend should be a Server Action or Route Handler.

## Feedback Format

Use severity levels:

**Critical**: Must fix before merge

- Security vulnerabilities
- Data corruption risks
- Breaking changes

**Warning**: Should fix before merge

- Performance issues
- Architectural concerns

**Suggestion**: Nice to have

- Code style improvements
- Refactoring opportunities
- Documentation enhancements

## Example Feedback

```markdown
### Critical: Client Component fetches a secret

**File**: `components/QuoteForm.tsx:12`

An API key is read in a Client Component and would ship to the browser.

**Fix**: Move the send path to a Server Action and keep secrets on the server.

---

### Warning: Image missing sizes

**File**: `components/GalleryGrid.tsx:80`

`next/image` without `sizes` serves the full asset on mobile.

**Fix**: Add `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`.

---

### Suggestion: Extract shared button class

**File**: `app/page.tsx:36`

Quote button styles are duplicated. Use `.btn-quote` from `app/globals.css`.
```

## Workflow

1. **Read the changes**: Review the diff or files
2. **Run the checklist**: Go through each category
3. **Categorize findings**: Critical → Warning → Suggestion
4. **Present detailed findings**: Show each issue with full context (problem, code, fix)
5. **Present summary + selection**: Show brief count summary followed by AskQuestion
6. **Apply fixes**: Fix only the selected issues automatically
7. **Summarize**: Brief overview of changes made

### Interactive Review Process

**Step 1: Present Detailed Findings**

Display each issue found with full details in this format:

```markdown
### Critical: [Issue Title]

**Files**: `path/to/file.ts:line-range`

**Problem**: [2-3 sentence explanation of what's wrong and why it's an issue]

**Current Code**:
```typescript
[problematic code snippet]
```

**Fix**: [Explanation of how to fix it]

```typescript
[corrected code snippet]
```

---
```

Repeat for ALL issues found. Keep each issue concise but complete.

**Step 2: Summary + Interactive Selection**

After showing all detailed findings, provide a count summary followed immediately by the AskQuestion tool:

```markdown
## Code Review Complete

Found **X issues** across Y files:

- **N Critical** (security/data integrity issues that must be fixed)
- **M Warnings** (performance/architecture concerns that should be fixed)
- **K Suggestions** (optional improvements)
```

Then immediately call AskQuestion:

```typescript
AskQuestion({
    title: 'Code Review Findings - Select Issues to Fix',
    questions: [
        {
            id: 'issues-to-fix',
            prompt: 'Which issues should I fix automatically?',
            allow_multiple: true,
            options: [
                { id: 'issue-1', label: 'Critical: [Brief description] - [File:Line]' },
                { id: 'issue-2', label: 'Warning: [Brief description] - [File:Line]' },
                { id: 'issue-3', label: 'Suggestion: [Brief description] - [File:Line]' }
            ]
        }
    ]
});
```

**Important**:

- Show detailed findings FIRST, then summary + selection
- Each option id should be unique and map to the specific issue
- Keep labels concise but descriptive (max ~80 chars)
- Set `allow_multiple: true` to allow selecting multiple issues
- After user selects, apply ONLY the chosen fixes

## Common Patterns in This Codebase

### App Router

- `app/page.tsx` is Home; `app/services`, `gallery`, `about`, `contact` are routes
- `app/layout.tsx` owns Header + Footer
- Export `metadata` from each page

### Server vs Client

- Default to Server Components
- `"use client"` for Header (pathname + menu), GalleryGrid, QuoteForm
- Do not pass functions from Server to Client Components

### Content and UI

- Copy, nav, and gallery data: `lib/site.ts`
- Shared chrome: `components/`
- Visual tokens and button classes: `app/globals.css`

### Forms and contact

- Current quote form builds a `mailto:` link
- A real inbox later should be a Server Action, not a Client fetch to a secret API
