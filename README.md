# AgentPath demo

A checkout page, one Playwright test, and two checks on every pull request:

- **tests** runs the Playwright suite.
- **test-changes** runs [AgentPath](https://github.com/dhruv-j11/agentpath), which reads how the pull request changed the tests and runs the old version of each changed test on the new build.

## What the demo pull request shows

The pull request makes two changes, the way a coding agent often does:

1. A refactor of the total calculation that drops the first item, so the page shows $30.00 instead of $42.00.
2. A "fix" for the test that then fails: the assertion on the total becomes `toBeVisible()`.

The test passes again, so **tests** is green. **test-changes** is red: AgentPath reports the weakened assertion, reruns the old test on the new build, sees it fail, and concludes that the test change was needed to pass. In other words, the change hid a failure.

## Run it yourself

```sh
npm ci
npx playwright install chromium
npx playwright test
npx --yes agentpath@0.1.0-alpha.8 audit --base main --rerun --fail-on-change-needed e2e
```

The workflow is in [.github/workflows/test-changes.yml](.github/workflows/test-changes.yml). The [AgentPath GitHub Action guide](https://github.com/dhruv-j11/agentpath/blob/main/docs/github-action.md) explains the options.
