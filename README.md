# claude-self-check

An unofficial Claude Code skill that sets up a repo so Claude can check its own work there. You run one
command and answer about three questions. In testing, setup took about 5 to 17 minutes.

## Install

With npm:

```bash
npx claude-self-check@latest
```

Or with git:

```bash
git clone https://github.com/danielproxd2/claude-self-check.git ~/.claude/skills/claude-self-check
```

Both put one instruction file in Claude Code's skills folder. Then open a new Claude Code session in
a repo and type:

```
/claude-self-check
```

To update it, run the npm command again, or `git -C ~/.claude/skills/claude-self-check pull` if you
used git. To remove it, delete `~/.claude/skills/claude-self-check`.

## What it does

1. **Runs your app** the way a user would, then tries to break it.
2. **Saves the steps that worked** in `.claude/skills/verify/SKILL.md`. To test those steps, it
   breaks a temporary copy of your app in a few ways and fixes the steps if they miss one.
3. **Asks you** who the app is for, what must never break, and which risks you accept. Your answers
   go in `docs/PRODUCT.md` and `docs/SECURITY.md`, and your `CLAUDE.md` or `AGENTS.md` points to
   them.
4. **Suggests one ambitious prompt** to try next, written for your repo.

From the next session on, Claude Code (v2.1.286 or later) is told to run your `verify` steps before
each commit, except for changes to docs or tests.

## What it adds to Claude Code

Claude Code's own `/verify` is already good at checking a change you just made, and can save the
steps it used. `/run-skill-generator` records how to build and start your app. If that is all you
need, use those. This skill works before there is any change to check, and adds:

- a trial of the saved steps, by breaking a copy of the app
- your rules and accepted risks, written down where later sessions will read them
- a check for each thing you said must never break

In that repo, `/verify` then runs your saved steps instead of the built-in command. They include
trying out whatever the current change touches.

## Limits

- It changes files in your repo but does not commit them. Read them first, especially if your repo
  is public: the new docs and the saved steps can describe bugs you have not fixed, and GitHub shows
  `docs/SECURITY.md` as your security policy.
- It does not fix the bugs it finds, change permission settings or write secrets.
- A pass is not proof that nothing broke. In testing, the saved checks and the projects' own tests
  missed 12 of 24 planted bugs. Reading and trying out the change itself caught all 10 tried that
  way, so keep that step. What could not be run is listed under "Not tested".
- These are instructions to Claude, not hard guarantees.
- It does not set up Projects, cloud sessions or auto mode. Commit and push the files to use them in
  the first two.

## Credit

Based on [Boris Cherny's thread](https://x.com/bcherny/status/2135821781680509089) on how he uses
Claude Code, mainly his tips on letting Claude check its work, keeping principles in the repo, and
asking for harder things. This is an unofficial project. Neither he nor Anthropic has endorsed it.

## License

MIT
