# Contributing
1. Pick an issue labelled **Help Wanted** and comment that you are working on it. PRs opened without communication are closed.
2. Fork and create a branch.
3. To add a resource, add one object to `data/resources.json`:

       { "id": "res-011", "title": "DevDocs", "url": "https://devdocs.io/",
         "description": "API docs in one place.", "category": "tools",
         "level": "beginner", "tags": ["docs"], "createdAt": "2026-12-16T00:00:00.000Z" }

4. Run `npm test`, then open a PR that links the issue.

Please be civil and respect people's time. No affiliate links or spam.
