# Project rules

## Auto-push to GitHub

After finishing a change the user asked for, publish it without asking:

1. Run `./node_modules/.bin/tsc --noEmit`, `./node_modules/.bin/next lint` and `./node_modules/.bin/next build`.
2. If all three pass, stage only the files that belong to the change, commit with a short message and `git push origin master`.
3. If a check or the push fails, do not push; say what failed. Never force-push.

Never commit secrets, `.env*` files, or lockfile/config changes that a build made as a side effect.
