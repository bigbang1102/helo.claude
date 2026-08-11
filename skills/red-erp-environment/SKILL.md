---
name: red-erp-environment
description: Use when Red ERP work needs MySQL or database access, redTools/gen-server checks, SSH or UNC access, WildFly UAT inspection, deployed-file verification, server logs, or mentions DB, remote, UAT, 137, 233, 238, REDDS, standalone.xml, reportdefault, or redTools.
---

# Red ERP Environment

Use this skill whenever work needs a Red ERP database, remote machine, deployed WildFly files, or server logs. Never guess a host, database, username, password, or target path.

## Load the private configuration

Before any connection or connection advice, locate and read the first existing file:

1. `%USERPROFILE%\.red-erp\environment.md` — preferred shared location.
2. `<current-project>\environment.md` — project-local fallback.
3. `C:\Users\Dev\Documents\excelgen\environment.md` — compatibility fallback on the current workstation.

Treat the selected file as secret. Do not paste credentials into chat, commit them, include them in a skill, or expose them in terminal output. If no private file exists, read [environment.example.md](references/environment.example.md), then ask the user to create the private file. Do not infer missing values.

## Choose the target

Confirm the intended purpose before connecting:

- Excel generation/redTools work uses the gen-server endpoint and its database from `environment.md`.
- UAT application behavior uses the datasource actually configured on the target WildFly server. Read `standalone.xml` and resolve the JNDI datasource (commonly `java:/REDDS`) before choosing a database.
- Remote file or log inspection uses the connection method and target path from `environment.md`. For UAT 233, use the SSH workflow below because its previous UNC share is no longer available.
- A dev checkout is not evidence of what is deployed. Compare the actual target file and `LastWriteTime` before diagnosing runtime behavior.

Never assume that the gen database and the application database are the same.

## Safe connection workflow

1. Read the private environment file.
2. Identify the exact environment, host, port, database/schema, and purpose.
3. Test reachability without mutation:
   - Database: connect and run `SELECT DATABASE(), NOW();` or `SELECT 1;`.
   - UNC/SMB: run `Test-Path -LiteralPath '<target>'`, then inspect only the required file.
   - HTTP: request the configured health/tool URL without submitting a generation or mutation action.
4. Report which target was reached without revealing credentials.
5. Perform only the authorized operation.
6. Verify against the same target environment, not a local copy.

## UAT 233 via SSH

Use the SSH alias `red233` for read-only inspection of `192.168.24.233`. Keep the account name and identity-file path in the user's private SSH configuration or `environment.md`; never copy them into this skill or chat. RDP is for human GUI access. SSH is the automation path.

The actual WildFly standalone directory on 233 is:

`E:\redr2_uat\wildfly-30.0.0.Final\standalone`

Quick connection check:

```powershell
ssh red233 whoami
```

For commands containing Windows paths or PowerShell expressions, send an encoded PowerShell script to avoid local/remote quoting errors:

```powershell
$remoteScript = @'
$standalone = 'E:\redr2_uat\wildfly-30.0.0.Final\standalone'
Get-Item -LiteralPath (Join-Path $standalone 'log\server.log') |
    Select-Object FullName, Length, LastWriteTime
Get-Content -LiteralPath (Join-Path $standalone 'log\server.log') -Tail 200
'@
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($remoteScript))
ssh -o BatchMode=yes red233 powershell -NoProfile -EncodedCommand $encoded
```

The deployed report root is:

`E:\redr2_uat\wildfly-30.0.0.Final\standalone\deployments\redjaka.ear\red.war\reportdefault`

To prove that a deployment reached 233, compare the exact remote file with the local source by SHA-256. A commit or local timestamp alone is not deployment evidence:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '<local-file>'

$remoteScript = @'
Get-FileHash -Algorithm SHA256 -LiteralPath '<absolute-file-on-233>' |
    Select-Object Path, Hash
'@
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($remoteScript))
ssh -o BatchMode=yes red233 powershell -NoProfile -EncodedCommand $encoded
```

Default to read-only cmdlets such as `Test-Path`, `Get-Item`, `Get-Content`, and `Get-FileHash`. Do not use `Set-Content`, `Copy-Item`, `Move-Item`, `Remove-Item`, deploy, or restart commands unless the user explicitly authorizes the exact operation and target. Do not retry the retired `\\192.168.24.233\redr2_uat` share.

## Database rules

- `SELECT`, schema inspection, and connection tests are read-only and allowed when relevant.
- `INSERT`, `UPDATE`, `DELETE`, `REPLACE`, DDL, procedures that mutate data, imports, and restores require explicit user authorization for the exact target and scope.
- Before an authorized mutation, run a narrowing `SELECT` and show the expected row count.
- Prefer a transaction when supported. Preserve the original values needed for rollback.
- Never place passwords directly in reusable scripts, shell history, screenshots, or output. Use an interactive prompt, protected client config, or process-scoped environment variable.
- If the configured connector/client is incompatible with an older server, use the connector version stated in `environment.md`; do not silently switch servers.

## Remote and WildFly rules

- Read-only inspection of deployed files and logs is allowed.
- Writing, replacing, deploying, moving, or deleting remote files requires explicit authorization and an exact target path.
- Before an authorized replacement, compare source and target timestamps/hashes and create a recoverable backup next to the exact target when practical.
- Do not start or restart WildFly or another long-running server. Give the user the exact command or console action to run.
- After the user restarts or reloads, verify using the real target log and deployed file timestamps.

## Sharing with another person

Distribute this skill folder without secrets. Give the recipient [environment.example.md](references/environment.example.md) and have them create:

`%USERPROFILE%\.red-erp\environment.md`

Each person maintains their own private credentials. Add that path to their global Git ignore or ensure it is outside every repository.

## Response checklist

Before claiming a connection or fix is verified:

- State the actual host/environment checked.
- Confirm the configured database or deployed path came from the private environment file or target datasource.
- Confirm verification happened on the target system.
- State any step the user must still perform, especially restart/reload.
