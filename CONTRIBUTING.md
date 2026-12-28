# Contributing

Thanks for helping with the ColorStack UofA site. You don't need to be an exec, or an expert.

Events, opportunities and links live in a Google Sheet, so a wrong date or a missing internship isn't a code change. Tell an exec, or email colorstackuofachapter@gmail.com.

## Set up

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
```

No keys or accounts are needed: locally the site reads the sample data in `src/data/`.

## Open a pull request

1. Pick an issue, or open one first if the change is large.
2. Fork the repo and make a branch.
3. Read `PRODUCT.md` (who the site is for) and `DESIGN.md` (how it looks) before changing copy or styles.
4. Run `npm test` and `npm run build`. Check your change at phone width too.
5. Open the pull request, say what changed and why, and add a screenshot for anything visual.

Someone from the chapter reviews every pull request before it merges.

## Please don't

- Commit keys, sheet links or anyone's personal information.
- Add photos of people without their permission.

By contributing you agree that your code is released under the MIT licence in `LICENSE`. The ColorStack name, logo and chapter photos are not covered by it.
