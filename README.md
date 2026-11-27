# Campus Events: Releases and Image Risks

A tiny Campus Events API for practising two habits:

1. Give every image a release tag you can trace back to a Git commit, and keep the last known-good image.
2. Read an image vulnerability report and choose a safe, tested fix.

The app has no npm dependencies. `GET /version` shows which release is running.

- Git tags `v1.4.0` and `v1.5.0` mark the two compatible releases.
- `reports/` holds real Trivy scan reports, so you do not need to install a scanner.
- `notes/` is where you write your release record and risk review.

Your assignment explains what to do. On Windows, use Git Bash.
