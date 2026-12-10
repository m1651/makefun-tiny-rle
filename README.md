# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins

![Competition](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)
![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/m1651/makefun-tiny-rle/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/m1651/makefun-tiny-rle/reward.svg)

An entry for the [Tiny RLE: Shortest Node 22 Run-Length Encoder Wins](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) bounty on make.fun.

## The entry

`main.ts` is a 163-byte Node.js 22 program that run-length-encodes uppercase ASCII strings: it reads the test case from `/input/<id>.in` and writes the encoding to `/output/<id>.out`. Each maximal run of identical characters becomes `<count><char>` (e.g. `AAABBC` -> `3A2B1C`).

## How it works

One regular expression does the whole job: `\d+\n` consumes the `T` line, and `(.)\1*` matches each maximal run, replaced by its length followed by its letter. Runs never cross lines, and counts are written in full decimal.

## How to run

```sh
node main.ts
```
