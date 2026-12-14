# Security policy

LXTools Rule Editor is a community tool for lab and debug use. It is not an F5 product and is not supported by F5.

## Supported versions

Only the latest release receives fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Report it privately through GitHub's private vulnerability reporting: open the **Security** tab of this repository and choose **Report a vulnerability**.

Include:

- the version (shown in the editor's About dialog) and how you installed it
- the steps to reproduce the problem
- what an attacker could do with it

You can expect an acknowledgement within a week. Fixes are released as a new RPM version.

## Scope

The editor runs in the browser and works on text. The only write to the BIG-IP is **To F5**, which asks for confirmation first. The iControl LX worker only reports status and removes its own Applications LX entry.
