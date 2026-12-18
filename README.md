# claude-skills

My Claude Code skills, packaged as a plugin marketplace.

## Plugins

| Plugin | What it does |
|---|---|
| `ste100` | Claude writes every answer about 80% in ASD-STE100 Simplified Technical English style: short sentences, active voice, one idea per sentence, simple words. It works in any language, Portuguese included. A small SessionStart hook loads the rules at the start of each session, so they apply to every request. The hook only reads a local file. It makes no network calls. |

## Install

In Claude Code:

```
/plugin marketplace add anderdietrich/claude-skills
/plugin install ste100@minhas-skills
```

The `ste100` hook needs Node.js on your PATH.

## License

MIT. See [LICENSE](LICENSE).
