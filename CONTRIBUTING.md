# Contributing

Thanks for your interest in LXTools Rule Editor. It is a community project for lab and debug use on F5 BIG-IP.

## Before you start

- For larger changes, open an issue first to discuss the idea.
- Keep the editor a single HTML file with no external dependencies. The RPM ships the files in `src/` as they are.
- Do not add real customer data, hostnames, IP addresses or credentials to the example iRules. Use placeholders such as `example.com` and `192.0.2.0/24`.

## Making a change

1. Fork the repository and create a branch from `main`.
2. Make your change in `src/presentation/index.html` or `src/nodejs/iruleEditorWorker.js`.
3. Open `src/presentation/index.html` in a browser and check the feature you changed, including the New UI theme.
4. Test any change that touches the BIG-IP (From F5, To F5, the Applications LX entry) on a lab device only.
5. Open a pull request with a short description of what changed and why.

## Building the RPM

On Linux with `rpmbuild` installed:

```sh
./build.sh
```

The package and checksum are written to `dist/`.

## License

By contributing, you agree that your contribution is released under the MIT License in [LICENSE](LICENSE).
