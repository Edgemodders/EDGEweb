window.EDGE_PHASES = window.EDGE_PHASES || {};
window.EDGE_PHASES["EDGErepo"] = {
 "checkedBy": "REDnode session (Claude), 2026-12-04",
 "phases": {
  "R1": {
   "summary": "One copy of the Nexus Mods release tool for every Edgemodders tool. Each tool's release workflow clones EDGErepo at the tag `v1` and runs the tool from there, so a fix reaches every tool by moving that one tag.",
   "built": "Built and in use. EDGErepo was made public on 2026-11-06 with the tool at `v1`. REDsave moved first and its release 0.1.1 on 2026-11-08 passed. The other repos moved the same day, REDnode last; no repo keeps a copy of the tool now. On 2026-11-18, at the owner's choice, `v1` moved to 6e7d1b4: a release now stops before any upload unless its Nexus changelog is a short summary. Twelve repos got a request issue to write such summaries; eleven are closed, REDsave #1 is still open. On main and not on `v1` yet: the check of Nexus's field limits (EDGErepo #1, commits baf56f9 and 44f424b of 2026-11-25).",
   "left": [
    "The rest of the test below: each tool's next release with Nexus ticked is that tool's own check. Tools with a Nexus page and no release through the current `v1` yet: REDsave (its #1 open), EDGEquest, EDGEmat's Wardrobe Designer page, and EDGEwave's second file (Voice). EDGEdirector, EDGEmobile and EDGEmap have no Nexus page yet.",
    "The owner's word to move `v1` to main, which adds the field-limit check (EDGErepo #1). After a move, every tool's next release is a check again."
   ],
   "waitsOn": [
    "Each tool's own next release, started by the owner or at the owner's word",
    "The owner: approve the move of `v1` for EDGErepo #1"
   ],
   "refs": ["ER1"],
   "notes": "Moving `v1` reaches every tool's next release at once, and the script runs with the organization's Nexus key: only people with write access to EDGErepo can move it. A change that would break a tool's workflow or nexus.json gets a new tag, `v2`, instead. EDGErepo #1 measured, with a 7-character version, that the field-limit check would stop EDGEwave's second file (304 characters) and EDGEbuilder (261) until their file descriptions are cut to 255.",
   "links": [
    { "label": "EDGErepo", "url": "https://github.com/Edgemodders/EDGErepo" },
    { "label": "EDGErepo README: the tool, the tag, Nexus changelogs", "url": "https://github.com/Edgemodders/EDGErepo/blob/main/README.md" },
    { "label": "EDGErepo changelog (what each move of v1 brought)", "url": "https://github.com/Edgemodders/EDGErepo/blob/main/CHANGELOG.md" },
    { "label": "EDGErepo #1: Nexus's field limits", "url": "https://github.com/Edgemodders/EDGErepo/issues/1" },
    { "label": "The plan: REDnode docs/edgerepo.md", "url": "https://github.com/Edgemodders/REDnode/blob/main/docs/edgerepo.md" }
   ],
   "updated": "2026-12-04",
   "tests": [
    {
     "name": "Real releases run from the v1 tag",
     "status": "partly run",
     "ranBy": "owner",
     "where": "on GitHub, in a tool's release workflow, and on its Nexus page",
     "ref": "ER1",
     "time": "a few minutes of reading per release, on top of the release itself",
     "cost": "nothing beyond the release",
     "what": "A tool's real release updates its Nexus page through the shared tool cloned at `v1`: the zip uploaded as the new main file, the old one archived, the short changelog posted, and the description pushed only when nobody edited it on Nexus.",
     "needs": [
      "A release of the tool that meets its own release gate: there is no separate test release",
      "The workflow's Nexus box ticked: **Update Nexus Mods** in REDnode and most tools (the box's name is the tool's own)",
      "The released changelog section with its short Nexus summary: lines starting New:, Changed:, Fixed:, Removed:, Other: or Needs:, at most 120 characters and 13 lines, no markdown, `Full changelog: <link>` last",
      "The organization's `NEXUS_KEY` secret (already set; nothing to do)"
     ],
     "before": "Nothing to set up for this test itself. If the description was edited on the Nexus site since the last release, pull it first from the tool's folder (`node ../EDGErepo/tools/nexus/nexus.mjs pull`, with `--ids-only` to keep the repo's text), check the diff and commit, or the run stops at step 3. These steps are read from the release workflows' step names; the repo's own record says only \"each repo's next release with Update Nexus Mods is its test\".",
     "steps": [
      { "n": "1", "do": "Start the tool's release workflow on GitHub with its Nexus box ticked (or ask its session to start it)", "expect": "The run starts" },
      { "n": "2", "do": "Open the run: **Actions**, the run, the build or release job. Find the step **The Nexus tool**", "expect": "Green. It is the clone of EDGErepo at `v1`" },
      { "n": "3", "do": "Find the step **Nexus Mods can take this release**", "expect": "Green, and its log says what the release will do: \"upload <version> as the main file's new version, replacing <old> (archived)\", the new Primary file, and whether the description is pushed" },
      { "n": "4", "do": "Find the step **Nexus Mods** (REDnode also has **Nexus Mods (REDswap)** and **Nexus Mods (app packs)**)", "expect": "Green: the zip uploaded, the changelog added, the description pushed or left alone" },
      { "n": "5", "do": "Open the tool's Nexus page", "expect": "The new version is the page's version and its Primary file; the old file is archived; the version's changelog is the short summary, one line per entry" }
     ],
     "report": "The tool, the version and the run's number, and which step was red if any. A stop at step 3 because the description changed on Nexus or the notes are too long is the tool doing its job: fix the repo and run again. A pass is all of steps 2 to 5. A fail is anything else: a crash, a wrong file, the Primary file left on the old version, or a Nexus edit overwritten.",
     "result": "Read from each repo's GitHub Actions runs on 2026-12-04. REDsave 0.1.1 passed on 2026-11-08 (run 42523723119), the first real release from `v1`. Since then, with steps 2 to 4 green: REDnode from 0.59.1 (2026-11-10, run 42814620646) to 0.84.0 (2026-12-01, run 46712783956), eleven releases, each with REDswap's and the app packs' steps green; REDagent 0.4.4 and 0.4.6; EDGEdeck 0.32.0 to 0.34.4; REDcode's releases from 2026-11-11 to 0.10.18 and the EDGEanim pack (2026-12-02); EDGEbuilder from 2026-11-08 to 0.14.0, and its Remove Doors page (2026-11-20); EDGEmat 0.3.2 to 0.3.4; EDGEhack once on 2026-11-12 (one of 0.1.0 to 0.1.2) and 0.1.3; EDGEkit 1.140.6 and 1.143.2; EDGEfab 0.1.0 and 0.2.0; EDGEchat 0.2.1. Stops that were the tool doing its job: REDcode on 2026-11-11 (the description had changed on Nexus; passed after a pull), EDGEkit 1.143.1 on 2026-11-19 and EDGEwave 0.3.0 on 2026-11-22 (notes not a short summary; EDGEwave's 0.3.0 was then uploaded from the dev PC). EDGEfab 0.2.1 on 2026-11-26 failed at the upload itself: Nexus refused a file description over 255 characters, which `v1` did not check. EDGEfab uploaded it from the dev PC with the `v1` tool, and the check is EDGErepo #1, on main, waiting for the owner. Which Nexus page versions were checked by eye (step 5) is not recorded per release.",
     "source": "REDnode docs/edgerepo.md, Status (\"Each repo's next release with Update Nexus Mods is its test\"); EDGErepo README.md and CHANGELOG.md"
    }
   ]
  }
 }
};
