# Campus Events: Releases and Image Risks

A tiny Campus Events API used to practise two habits:

1. Give every image a release tag you can trace back to a Git commit, and keep the last known-good image.
2. Read an image vulnerability report and choose a safe, tested fix.

The app has no npm dependencies. `GET /version` shows which release is running.

- Git tags `v1.4.0` and `v1.5.0` are the two compatible releases.
- `reports/` holds Trivy reports for the course image, supplied so you do not need to install a scanner.

Your assignment explains what to do. On Windows, use Git Bash.
