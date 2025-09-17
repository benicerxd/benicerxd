---
tags:
  - "#quartz"
  - "#personal"
---
- to sync changes with 
	- open up node.js command prompt
	- `cd` to my website location - my-notes 
		- `npx quartz sync` 
	- to see changes locally 
		- `npx quartz build --serve` 
- metadata - [[Frontmatter]] plugin 
```md title="content/note.md"
---
title: Example Title
draft: false
tags:
  - example-tag
---

The rest of your content lives here. You can use **Markdown** here :)
```
- update quartz
```bash 
npx quartz update
```
##### quartz notes to review/implement
[[configuration]]
[[layout]] and styles 
[[NotFoundPage]]
