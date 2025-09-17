---
tags:
  - "#vscode"
  - "#i"
  - "#unsolved"
  - "#college"
  - "#personal"
---
###### PROBLEM
general regex overview
! unsolved notes, just to reference at work 
###### SOLUTION

| Pattern | Matches                          | Example   | Finds                    |
| :------ | :------------------------------- | :-------- | :----------------------- |
| `.`     | Any character except newline     | `c.t`     | `cat`, `cot`, `cut`      |
| `*`     | 0 or more of previous            | `ba*`     | `b`, `ba`, `baa`, `baaa` |
| `+`     | 1 or more of previous            | `ba+`     | `ba`, `baa` but NOT `b`  |
| `?`     | 0 or 1 of previous               | `ba?`     | `b`, `ba`                |
| `[]`    | Any single character in brackets | `[abc]`   | `a`, `b`, or `c`         |
| `[^]`   | Any NOT in brackets              | `[^0-9]`  | Any non-digit character  |
| `-`     | Range                            | `[a-z]`   | Any lowercase letter     |
| `^`     | Start of line                    | `^Hello`  | `Hello` at start of line |
| `$`     | End of line                      | `world!$` | `world!` at end of line  |
| `       | `                                | OR        | `cat``dog``cat` or `dog` |
| `()`    | Group                            | `(ab)+`   | `ab`, `abab`, `ababab`   |
| `\d`    | Digit (0-9)                      | `\d\d`    | `42`, `10`, etc.         |
| `\D`    | Not a digit                      | `\D`      | `A`, `#`, `!`, etc.      |
| `\w`    | Word character                   | `\w+`     | `hello`, `abc123`        |
| `\W`    | Not a word character             | `\W`      | `@`, `!`, etc.           |
| `\s`    | Whitespace                       | `\s+`     | Spaces, tabs, newlines   |
| `\S`    | Not whitespace                   | `\S+`     | `abc`, `foo`, etc.       |
| `{n}`   | Exactly n times                  | `a{3}`    | `aaa`                    |
| `{n,}`  | At least n times                 | `a{2,}`   | `aa`, `aaa`, ...         |
| `{n,m}` | Between n and m times            | `a{2,4}`  | `aa`, `aaa`, `aaaa`      |
| `\b`    | Word boundary                    | `\bcat\b` | `cat` as a whole word    |
| `\`     | Escape special character         | `\.`      | A literal `.`            |

- **Multiline mode:** By default, `^` and `$` work per line.
- **Replace with Groups:** Use `$1`, `$2`, ... in the replace box for captured groups.
    - Example: Find `(\w+)\s+(\w+)` and replace with `$2 $1` to swap first and last names.
- [ ] practice this!! 
