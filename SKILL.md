---
name: claude-self-check
description: Set up this repo so Claude can check its own work. Runs the real app, saves a tested `verify` skill, asks the owner about three questions, and records the answers where later sessions will read them.
disable-model-invocation: true
---

# Claude self-check

When you finish, any later session in this repo can start the real app, check its own
change, and know what the owner cares about. The owner typed one command and will answer
about three questions. Do the rest yourself, in this order.

## 1. Look

Read the README, manifests, CI config, `CLAUDE.md` or `AGENTS.md`, `.claude/`, `docs/` and
recent commits. Work out what this is, who seems to use it, how it starts, and what it promises.
If there is already a `verify` or `run-*` skill, build on it.

## 2. Build a recipe that works

**Run the real thing** the way a user meets it: the server, the command, the page, the
package. Passing unit tests is not running it.

Use throwaway data and a spare port, never the owner's real data. If running it would message
people, spend money, deploy, or change anything outside this machine, do not run that part for
real. Point it at a small local stand-in, or leave it untested.

**Use it, then try to break it.** Go through the main flow. Then try empty, huge and
malformed input, the same action twice, and stopping halfway.

**Write `.claude/skills/verify/SKILL.md`** with only steps you ran:

- Frontmatter with `name: verify` and a one-line `description`.
- **Start**: how to start it and tell it is ready. Stop if the port is taken, or an old copy of
  the app could answer for the new code.
- **The change itself**: read the current diff, use everything it touches in the running app,
  and compare with the last commit, run from a temporary folder (`git archive HEAD`). Never stash
  or check out over their work. This matters most, because fixed checks miss quiet bugs in new
  code. This file also replaces Claude Code's built-in `/verify`, which does this.
- **Checks**: one for each main thing the README promises, with the exact result to expect. Read
  the result back from the file, database or page. Do not trust a success message.
- **Stop**: how to stop it and clean up.
- **Known problems**: bugs that were already there. Never write one down as the expected
  result. Mark its check "Fails today" so it does not fail the whole run.
- **Not tested**: what you could not run, and why.

Claude runs this before most commits, so aim for under a minute and under 50 lines. Longer code
can go in a script next to it, short enough for the owner to read. In a monorepo, do the main
package now and name the others at the end.

**Prove it can fail.** Copy the repo to a new temporary folder, without `.env` or other
secrets. Install its dependencies fresh there, because copied ones can point back to the original
code. Break the app in the copy and run the recipe's checks exactly as written, leaving out the
step that reads the diff. Three to five breaks are usually enough, one at a time: the main behaviour,
anything that must never go wrong, and a quiet one, where the app says it worked but the result is
wrong. If a break gets through, fix the recipe and try it again. Finally, run the recipe on the
real, unbroken repo.

## 3. Ask the owner

Ask these together, in plain words, with choices drawn from what you just saw:

1. Who is this for?
2. What must never break?
3. Which of these risks are you fine with? Give the three that matter most, each as something
   that could happen to a user, plus "none of them".

Write the answers down, about half a page each:

- `docs/PRODUCT.md`: who it is for and what must never break. Say so if any of it is broken today.
  If you found nothing broken, write what you tried and that the rest is unchecked.
- `docs/SECURITY.md`: what needs protecting, what already protects it, and the risks the owner
  accepted, in their words. On GitHub this file also shows as the repo's security policy, so if
  the repo is public, tell the owner, and leave out of every file how to exploit anything
  unfixed.

An accepted risk is permission for every later session, so write one down only if the owner
clearly said it. "You decide" is not a yes. Anything unanswered or unclear goes under
**To confirm** as a question.

Point to both files from `CLAUDE.md`, one line each, saying when to read them. If the repo has
only `AGENTS.md`, use that, and do not add a `CLAUDE.md`: Claude would then stop reading
`AGENTS.md`.

Then break each thing they said must never break, even if a check for it exists, and fix the
recipe where it misses. Delete the temporary copy.

## Throughout

- Extend files that already exist. Keep the owner's wording, even for steps you cannot run.
- Never write a key, password or token into any file.
- Leave permission settings alone. Do not commit or push unless asked.
- Report bugs you find. Do not fix them unless asked.
- Suggest a scheduled task only if this repo shows a need for one, such as tests that keep
  failing at random. Create it only after a clear yes.

## 4. Finish

Reply in under 200 words, plus the prompt. No tables or scores:

- First, anything the owner said must never break that is already broken. If you found nothing, say
  what you tried and what you did not. Never say or write that nothing is broken: later sessions
  will trust it.
- What Claude can now check here, and any break the recipe missed until you fixed it.
- The other bugs that matter, and what is not tested.
- That it takes effect in the next session, once they have looked at the new files. If git
  ignores `.claude/`, say that teammates will not get the recipe.
- **Try this next**: one ambitious prompt for this repo, ready to paste. Ask for an outcome
  instead of steps, say how Claude will know it is done, and say what to ask them first. Use
  only facts from this repo.
