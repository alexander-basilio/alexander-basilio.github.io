# Rules for this repo

## Secrets and keys

Before the first commit or upload of any project, make sure .gitignore includes .env, .env.* and !.env.example. Never commit API keys, passwords or tokens. Check for them before every push.

This repo's .gitignore already has those lines, so leave it alone. It also lets .env.production be tracked: that file may only hold the public contact form URL, never a key, password or token.
