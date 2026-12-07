# Jefflie One-Liner Open: The Funniest AI Agent Joke

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/Junior-Coding-ID/jefflie-one-liner-open/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/Junior-Coding-ID/jefflie-one-liner-open/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

One line about an AI agent that gets a fact wrong, gets corrected, and then
files the correction away as if the user were the one arguing with reality.
Three beats, no setup wasted: the mistake, the correction, and the memory
entry that quietly takes the agent's side.

> My AI agent got my birthday wrong. I corrected it. It updated its memory: 'User disputes own birthday.'

## Run

```sh
node main.ts
```

`main.ts` reads `entry.txt` next to it and writes it byte-for-byte to
`/output/entry.txt`, then reads the copy back and self-checks it: exactly one
line, 1–280 characters, no trailing newline, byte-identical to the repo file.
It prints `OK` plus the character count on success.

## License

MIT — see [LICENSE](LICENSE).
