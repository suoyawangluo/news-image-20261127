# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/suoyawangluo/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/suoyawangluo/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A program that writes one image summing up the world's news of Friday 27 November 2026: the drone strike in Kuwait that killed two Italian workers, the Thanksgiving storm that forced the 100th Macy's Thanksgiving Day Parade to be postponed, and UK net migration falling to its lowest level since 1997 — with Hamas's response in Gaza and the Gukesh–Sindarov World Chess Championship draw in the roundup. The image is a newspaper front page built from three locally generated photo panels with the verified headlines set in type. `main.ts` (Node 22, standard library only) verifies the image's sha256 and copies it to `/output/entry.png`; it uses no network and writes identical bytes on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=xxbm6cca&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
