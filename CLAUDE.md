# BetterTTV

See [README.md](README.md) for building, the dev server and linting.

## Releasing a new version

Only release when asked to. A release ships to every user.

1. Start from an up-to-date `master` with green CI.
2. Bump the version without letting npm tag it:
   ```
   npm version X.Y.Z --no-git-tag-version
   ```
3. Commit `package.json` and `package-lock.json` to `master` with the message `bump version`.
4. Create an annotated tag named `X.Y.Z` (no `v` prefix) and push `master` and the tag:
   ```
   git tag -a X.Y.Z -m "bump version"
   git push origin master
   git push origin X.Y.Z
   ```
5. Wait for the tag's CI run. It builds the production bundle and publishes the GitHub release with `betterttv.tar.gz` attached and an empty body.
6. Add the release notes:
   ```
   gh release edit X.Y.Z --notes-file notes.md
   ```

### Release notes

The notes are shown to users in the settings changelog, so write them for users, not developers.

- Use CRLF (`\r\n`) line endings. `src/modules/settings/pages/Changelog.jsx` only turns `\r\n` into line breaks, so notes with bare `\n` render as one run-on line. Notes typed into the GitHub web UI get CRLF automatically; a notes file written locally does not.
- Check what GitHub stored: `gh api repos/night/betterttv/releases/tags/X.Y.Z -q .body | od -c | head`.
- List the pull requests merged since the previous tag (`git log PREVIOUS..master --oneline`). Leave out dependency bumps, translation updates and other changes users can't see.
- Format: a `Bugfixes:` section, then an `Improvements:` section, with a blank line between them. Drop a section that would be empty. One line per pull request:
  ```
  Bugfixes:
  - #8396 - Fix BetterTTV chat commands like /join, /part and /chatters missing from command suggestions and doing nothing

  Improvements:
  - #8387 - Add a Rate BetterTTV link to settings
  ```
- Start bugfix lines with "Fix" and improvement lines with a verb like "Add". ` #1234` is turned into a link by the changelog page.
