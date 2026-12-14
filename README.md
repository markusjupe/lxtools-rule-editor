# LXTools Rule Editor

Editor for F5 iRules®

A browser-based editor and syntax checker for F5 BIG-IP iRules (Tcl), installed on the BIG-IP as an Applications LX package.

> **For lab and debug use only.** Community tool, not an F5 product and not supported by F5. Test every rule on a lab BIG-IP before use.

![Editor with an example iRule](docs/screenshots/editor.png)

## Features

- Tcl editor with line numbers, find and replace, bookmarks, line operations and wrap text
- Syntax check with errors, warnings and notes; runs on demand or while you type
- 229 built-in example iRules, plus import and export of your own examples
- **From F5** and **To F5**: open or save iRules on the BIG-IP (writing needs your confirmation; an optional backup is downloaded first)
- New UI (dark navy look with a dark blue editor), zoom, cursor styles, data group builder, metadata block and SHA-256 checksum
- Optional AI assistant for an OpenAI-compatible local server

![Examples panel](docs/screenshots/examples.png)

![New UI](docs/screenshots/new-ui.png)

![About dialog](docs/screenshots/about.png)

## Install

Download the RPM and `SHA256SUMS` from the [latest release](https://github.com/markusjupe/lxtools-rule-editor/releases/latest) and check the checksum:

```sh
sha256sum -c SHA256SUMS
```

Upload the RPM to `/var/config/rest/downloads/` on the BIG-IP and install it:

```sh
curl -sk -u <user> -H "Content-Type: application/json" -X POST \
  https://<bigip>/mgmt/shared/iapp/package-management-tasks \
  -d '{"operation":"INSTALL","packageFilePath":"/var/config/rest/downloads/lxtools-rule-editor-1.0.0-1.noarch.rpm"}'
```

Open **LXTools Rule Editor** in Applications LX.

### Install with the BIG-IP web UI

1. Download `lxtools-rule-editor-1.0.0-1.noarch.rpm` from the [latest release](https://github.com/markusjupe/lxtools-rule-editor/releases/latest) and check it against `SHA256SUMS`.
2. In the BIG-IP web UI, go to **iApps > Package Management LX**.
3. Click **Import**, choose the RPM file from your computer, and click **Upload**.
4. When the package appears, click **Install**. Wait until its status is **READY**.
5. Go to **iApps > Application Services**, open **Applications LX**, and click **LXTools Rule Editor**. The editor opens in the page.

If the entry does not appear under Applications LX, reload the page after a few seconds. The package's worker registers the entry about five seconds after it starts.

To uninstall, remove the Applications LX entry, then uninstall the package `lxtools-rule-editor-1.0.0-1.noarch`.

## Notes

- The editor changes an iRule on the BIG-IP only through **To F5**, after you confirm.
- The AI assistant request goes from your browser to the endpoint you set. The editor is served over HTTPS from the BIG-IP, so browsers block plain `http://` endpoints. Use an HTTPS endpoint, or run a local copy of `index.html`.
- Nothing in the editor compiles or runs an iRule.
- Build from source on the BIG-IP: the RPM is built with the device's own `rpmbuild` (rpm 4.11). `./build.sh` is the same build for a Linux host with `rpmbuild`.

## Contributing and security

- Bug reports and pull requests: see [CONTRIBUTING.md](CONTRIBUTING.md).
- Security problems: see [SECURITY.md](SECURITY.md). Do not report them in a public issue.

## License

MIT. See [LICENSE](LICENSE).

Copyright (c) 2026 Markus Jupe.

## Disclaimer

F5, BIG-IP, TMOS, iControl and iRules are trademarks of F5, Inc. This project has no connection to F5, Inc. The example rules replace neither the F5 documentation nor F5 Support.
