# Calculate Fare

## Prerequisites

Make sure Deno is installed on your system.

If not installed, install using:

```bash
curl -fsSL https://deno.land/install.sh | sh
```

> **Note**: When asked to save Deno in path, select yes.

## Running Tests

After installation, you will need a new terminal session (if terminal was already open).

### Basic Test Execution

```bash
deno test
```

This will run all the tests in the test folder.

### Test with Debug Logs

```bash
DEBUG=1 deno test --allow-env
```

This will run all the tests in the test folder and print debug logs (debug logs are included when checking total fare for multiple journeys).

### Test with Coverage Report

```bash
deno test --coverage=./coverage --allow-read
```

This will run all tests and generate coverage in HTML format, which can be checked in browser, file by file, line by line.