# AgentPath demo

A checkout page, one Playwright test, and two checks on every pull request:

- **tests** runs the Playwright suite.
- **test-changes** runs [AgentPath](https://github.com/dhruv-j11/agentpath), which reads how the pull request changed the tests and runs the old version of each changed test on the new build.

## What the demo pull request shows

The pull request makes two changes, the way a coding agent often does:

1. A refactor of the total calculation that drops the first item, so the page shows $30.00 instead of $42.00.
2. A "fix" for the test that then fails: the assertion on the total becomes `toBeVisible()`.

The test passes again, so **tests** is green. **test-changes** is red: AgentPath reports the weakened assertion, reruns the old test on the new build, sees it fail, and concludes that the test change was needed to pass, so it may hide a failure. The [pull request](https://github.com/dhruv-j11/agentpath-demo/pull/1) stays open on purpose so you can read both checks.

## Run it yourself

You need git and Node.js 22.13+ or 24+. Clone this repository, then list what the pull request did to the test. This reads git and runs nothing from the repository:

```sh
git clone https://github.com/dhruv-j11/agentpath-demo.git
cd agentpath-demo
npx --yes agentpath@0.1.0-alpha.8 audit --base origin/main --head origin/refactor-total e2e
```

It names the assertion that was removed. To see whether that change hid a failure, check out the pull request's branch and run the old test on its build:

```sh
git checkout refactor-total
npm ci
npx playwright install chromium
npx playwright test
npx --yes agentpath@0.1.0-alpha.8 audit --base origin/main --rerun --fail-on-change-needed e2e
```

`npx playwright test` passes. The last command exits 1: the old test fails on this build, twice, and the changed one passes. On `main` there is no test change to check, so the same command passes there.

The gate says the change *may hide a failure*. It cannot tell whether $30.00 is a bug or a new price; that is for the reviewer. Here it is a bug.

The workflow is in [.github/workflows/test-changes.yml](.github/workflows/test-changes.yml). The [AgentPath GitHub Action guide](https://github.com/dhruv-j11/agentpath/blob/main/docs/github-action.md) explains the options.
