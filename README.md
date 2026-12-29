# MICROPEN Summary Proxy

This is a summary proxy used in [MICROPEN](https://mi.kuropen.org/) Misskey server.

Overview of the summary proxy system is available in https://github.com/misskey-dev/summaly/blob/master/README.md.

## Customized behavior
In this section, *upstream* means [misskey-dev/summaly](https://github.com/misskey-dev/summaly).

- When a URL of YouTube or Spotify is found, upstream finds player information from the response HTML, but this sometimes fails. This version always uses oEmbed API.
- When a URL with North Korean ccTLD (`.kp`) comes, this version always responds with an error.

## Environment
We use Bun instead of Node.js in operation of this version.

## Development

To install dependencies:
```sh
bun install
```

To run:
```sh
bun run dev
```

open http://localhost:3000
