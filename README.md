# Post-Quantum Guide for Solo Stakers

A step-by-step guide, for Linux, Windows and Mac, to making and registering post-quantum (PQ) validator keys before Ethereum's Izar upgrade.

Created by **Yorick** (EthStaker) and **Ken Smith** ([NextBlock Solutions](https://nextblock.solutions)).

**Status: draft.** The tools and dates are not final. Do not use it for mainnet yet.

Read it at **<https://htimsk.github.io/pq-staking-guide/>**. The tabs and copy buttons only work there, not in GitHub's file view.

## Preview it on your computer

```sh
python -m pip install -r requirements.txt
```

```sh
zensical serve
```

Then open <http://localhost:8000>.

## Before this guide can say "ready for mainnet"

- [ ] Someone has run a full key with `--use-gpu` on Linux, on Windows and on a Mac, and checked the questions and file names in Steps 4 and 5.
- [ ] The key times and the January 24 target in `docs/assets/js/calculator.js` match `docs/post-quantum/plan.md` and `docs/index.md`.
- [ ] The queue times (exit, merge) in `plan.md`, `multiple-validators.md` and `index.md` are current. Check validatorqueue.com.
- [ ] The sweep threshold still cannot be changed after Izar (`background.md`, `plan.md`).
- [ ] The dates in `docs/index.md` **and** in the picture `docs/post-quantum/img/timeline.svg` are up to date.
- [ ] `ethstaker-deposit-cli` has a final release with PQ support. Then replace the `v2.0.0-dev` download commands in `docs/post-quantum/install.md`.
- [ ] Staker Console makes the batch file on mainnet too. Then update the link in `docs/post-quantum/multiple-validators.md`.
- [ ] Staker Console can submit PQ registrations. Then write out the clicks in `docs/post-quantum/register.md`.
- [ ] The registration contract is live on Hoodi, and someone has followed the whole guide there, on Linux, on Windows and on a Mac.
- [ ] The Heze and Izar dates and the registration cut-off are announced. Then update the table in `docs/index.md`.
- [ ] Validator clients document how to import PQ keys. Then finish `docs/post-quantum/register.md`.

## Moving it to the EthStaker knowledge base

[ethstaker-knowledgebase](https://github.com/ethstaker/ethstaker-knowledgebase) uses the same site builder, so the pages move over as they are:

1. Copy `docs/post-quantum/` to its `docs/post-quantum/`.
2. Copy `docs/index.md` to its `docs/post-quantum/index.md`, and remove `post-quantum/` from the links in it. In the other pages, change `../index.md` to `index.md`.
3. Add the pages to `nav` in its `mkdocs.yml`, and add `pymdownx.tasklist`, `md_in_html` and `tables` to its `markdown_extensions` if they are missing.
