# Experiment 2: Does the visualization of changes affect review effectiveness?

A controlled experiment comparing two ways of showing a change: a **unified diff** (one column) and a **side-by-side diff** (two columns). Participants decide whether a modification implements a change request without introducing any unintended change. We measure accuracy and response time.

Experimentation & Evaluation 2026, Assignment 2.

## Project structure

```text
experiment-02/
├── README.md
├── index.html                 # redirects the GitHub Pages address to app/
├── server.py                  # local server: serves the app, assigns groups, saves results to data/
├── app/                       # the web application (plain HTML/CSS/JS, no build step)
│   ├── index.html
│   ├── style.css
│   ├── config.js              # practice count, pause length, minimum window width, Latin-square groups
│   ├── scenarios.js           # all experimental materials (code and text twins, ground truth)
│   ├── diff.js                # line diff and the two layouts
│   ├── session.js             # task order, counterbalancing, CSV export
│   └── app.js                 # screens and data recording
├── materials/scenarios.md     # readable export of all scenarios (generated)
├── data/
│   ├── pilot/                 # pilot CSV files (?pilot=1), not used in the main analysis
│   └── main/                  # one CSV file per participant
├── analysis/
│   ├── settings.json          # cleaning rules (time cap, minimum time, alpha)
│   ├── pilot.py               # practice count and time cap from the pilot
│   ├── analysis.py            # descriptive statistics, confidence intervals, paired tests, figures
│   ├── requirements.txt
│   └── figures/
├── results/                   # tables written by the analysis scripts
├── tests/                     # material checks, counterbalancing checks, simulator, browser walkthrough
└── tools/
    ├── build_scenarios.py     # generates app/scenarios.js (the materials)
    ├── export_materials.js
    └── google-apps-script.gs  # collects results in a Google Sheet when hosted on GitHub Pages
```

## Requirements

- A recent browser (Chrome, Firefox, Safari or Edge) on a laptop or desktop.
- Node.js 18 or newer, only for the checks in `tests/` and `tools/`.
- Python 3.9 or newer with pandas, scipy and matplotlib:

```bash
python3 -m pip install -r analysis/requirements.txt
```

## 1. Check the materials and the app logic

```bash
node tests/materials.test.js
node tests/session.test.js
```

The checks confirm that each set holds 4 correct and 4 incorrect scenarios with one of each kind of unintended change, that counting highlighted areas never reveals the answer, that the code and text versions of every scenario have the same rules, that both layouts show exactly the same removed and added lines, and that every group sees all 16 scenarios once, 8 per layout.

### How the materials are built and balanced

The materials are generated: edit `tools/build_scenarios.py`, run `python3 tools/build_scenarios.py` (it writes `app/scenarios.js`), then `node tools/export_materials.js` (it writes `materials/scenarios.md`) and the checks above.

Every scenario is a price table of 9 rules (a museum, a pool, a taxi, …), rendered once as code and once as sentences from the same rule list. Every change request asks for 2 or 3 changes, so a participant always has to compare each highlighted change with the request.

| | Correct (answer Yes) | Incorrect (answer No) |
| --- | --- | --- |
| 2 highlighted areas | 2 per set: the request changes 2 rules | 2 per set: the request changes 2 rules, and the unintended change hides inside a requested line or on the rule right next to it |
| 3 highlighted areas | 2 per set: the request changes 3 rules | 2 per set: the request changes 2 rules, and the unintended change is on a separate rule (top twice, bottom twice overall) |

Each kind of unintended change (changed value, changed condition, removed rule, added rule) is hidden next to a requested change once and on a separate rule once.

## 2. Run the experiment

There are three ways to run it:

- **GitHub Pages + Google Sheet (used for the study):** always online, results collected in a Google Sheet, groups balanced by the sheet script (section 2b).
- **With the local server:** `python3 server.py`, then open http://localhost:8000. Groups are assigned automatically and each participant's file is saved straight into `data/main/` (or `data/pilot/`). Use this for the shared link (section 2a).
- **Without a server:** open `app/index.html` directly. The group comes from `?group=` (or is random) and the participant downloads a CSV file at the end and sends it to you.

URL parameters:

| Parameter | Meaning |
| --- | --- |
| `?group=1` … `?group=4` | Forces a Latin-square group. With the server this is not needed: it gives each new participant the group with the fewest completed participants in their track. Without the server and without this parameter, the group is random. |
| `?pilot=1` | Pilot mode: 6 practice tasks instead of `PRACTICE_COUNT`; the file name starts with `exp02_pilot_`. |
| `?track=code` / `?track=text` | Forces a track (normally set by the background question). |
| `?pid=P07` | Sets the anonymous participant id (otherwise random, e.g. `P-K7Q2MX`). |

With the server, results are saved as `data/main/exp02_<id>.csv` (pilot: `data/pilot/exp02_pilot_<id>.csv`); an existing file is never overwritten. Without the server, the browser downloads the same file and the participant sends it to you; if the upload to the server ever fails, the app falls back to this download. A copy is also kept in the browser's local storage.

### 2a. Sharing a link from your laptop

1. Plug the laptop in and keep it awake for the whole collection period. On macOS, run `caffeinate -dis` in a second Terminal window (Ctrl+C to stop).
2. Start the server from the project folder: `python3 server.py` (keep this Terminal window open).
3. Forward port 8000 to get a public link. Either:
   - **VS Code:** open the Ports panel (View > Open View > Ports), click *Forward a Port*, enter `8000`, right-click the row and set *Port Visibility* to *Public*, then copy the forwarded address. Visitors see a one-time "You are about to connect to a developer tunnel" page and must click *Continue*; mention this in the invitation.
   - **cloudflared** (no account needed): `brew install cloudflared`, then `cloudflared tunnel --url http://localhost:8000`, and copy the `https://….trycloudflare.com` address it prints.
4. Open the link yourself in a private window and complete one test run with `?pid=TEST`, then delete `data/main/exp02_TEST.csv` before inviting anyone.
5. Send the link. For the pilot, add `?pilot=1` to it.
6. Check progress with `ls data/main`. The link stops working when the laptop sleeps, the server stops or the tunnel closes, and the cloudflared address changes on each restart, so re-send it if you restart.


### Session flow

1. Welcome page with neutral instructions and a consent checkbox. The app refuses windows narrower than 1280 px.
2. Background form: can the participant comfortably read simple code (this sets the track), programming experience, familiarity with diff tools, role, age group, gender (both optional via "Prefer not to say"), device.
3. Explanation of both layouts with the same example.
4. Practice tasks, alternating layouts and ending on the layout of part 1, with feedback.
5. Part 1: 8 tasks in one layout, no feedback.
6. A 10-second pause.
7. Part 2: 8 tasks in the other layout, no feedback.
8. Closing questions: preferred layout and comments.

### Design

Within-subjects, with a 4-group Latin square inside each track:

| Group | Part 1 | Part 2 |
| --- | --- | --- |
| 1 | Set A, unified | Set B, side-by-side |
| 2 | Set A, side-by-side | Set B, unified |
| 3 | Set B, unified | Set A, side-by-side |
| 4 | Set B, side-by-side | Set A, unified |

Task order inside each part is shuffled with a seeded generator; the seed is logged, so every order can be reproduced.

### Control variables

| Control variable | Value | How |
| --- | --- | --- |
| Scenario content | Identical in both layouts | Both layouts are built from the same diff |
| Visual style | Same font, size, colours, line numbers and −/+ markers | One stylesheet |
| Screen | Window at least 1280 px wide | Checked before the start and before every task |
| Distractions | One sitting, notifications off | Asked on the welcome page; tab switches and time out of focus are logged per task |
| Practice | `PRACTICE_COUNT` tasks, set from the pilot | `app/config.js` |
| Feedback | None on measured tasks | Only practice tasks show feedback |
| Timing | From the first paint of the task to the click, `performance.now()` | Measured in the browser, independent of the network |

### Data dictionary (one row per task)

| Column | Meaning |
| --- | --- |
| `participant_id`, `track`, `group`, `group_source`, `seed` | Who, which track and group, and how the group was set (`server` = the Google Sheet script or server.py, `url`, or `random`) |
| `phase`, `block`, `position_in_block`, `overall_position` | `practice` (block 0) or `measured` (block 1 or 2) and position |
| `scenario_id`, `scenario_set`, `layout` | What was shown and how |
| `truth`, `unintended_kind`, `unintended_position`, `diff_areas` | Ground truth of the scenario: kind and place of the unintended change (`adjacent`, `top`, `bottom`), number of highlighted areas |
| `answer`, `correct` | `yes`/`no`, and 1 if it matches the ground truth |
| `time_ms` | Response time in milliseconds |
| `interrupted`, `blur_count`, `unfocused_ms` | `interrupted` is 1 if the tab was hidden or the window was out of focus for more than 2 s in total during the task; the number of focus losses and their total duration are logged too |
| `can_read_code` … `device` | Background answers (programming years, diff-tool familiarity 1-5, role, age group, gender, device); age group and gender allow "prefer not to say" and are only used to describe the sample |
| `window_width`, `window_height`, `user_agent` | Screen and browser |
| `preferred_layout`, `comments` | Closing questions |

### 2b. Hosting on GitHub Pages with a Google Sheet

One-time setup:

1. **Google Sheet.** Create an empty Google Sheet (for example "diff-review-results"). Open *Extensions > Apps Script*, delete the example code, paste the whole of `tools/google-apps-script.gs`, and save.
2. **Deploy the script.** Click *Deploy > New deployment*, choose type *Web app*, set *Execute as: Me* and *Who has access: Anyone*, then *Deploy*. Allow the permissions it asks for (Google warns that the app is unverified: choose *Advanced > Go to … (unsafe)*; it is your own script). Copy the *Web app URL* (it ends in `/exec`).
3. **Connect the app.** Paste that URL into `RESULTS_URL` in `app/config.js`, commit and push.
4. **Turn on Pages.** On GitHub: *Settings > General > Danger Zone > Change visibility > Public* (free Pages needs a public repository), then *Settings > Pages*, *Source: Deploy from a branch*, branch `main`, folder `/ (root)`, *Save*. After about a minute the study is at `https://<username>.github.io/diff-review-experiment/`.
5. **Test.** Open the link with `?pid=TEST` and finish one run. The sheet now has a tab `main` with 18 rows. Delete those rows (keep the header row) before inviting anyone.

Results land in the tab `main` (pilot runs, `?pilot=1`, in the tab `pilot`), one row per task, with every value stored as text. If the script is ever unreachable, the app falls back to a random group and a CSV download, which the participant sends to you.

To analyse: open the tab, *File > Download > Comma-separated values (.csv)*, and save the file in `data/main/` (the pilot tab in `data/pilot/`). The scripts read every CSV file in the folder, whether it holds one participant or all of them.

If you change the script later, use *Deploy > Manage deployments > Edit > New version* so the URL stays the same.

## 3. Pilot: fix the practice count and the time cap

**Done on 11 December 2026** with 3 code-track participants (`data/pilot/pilot-2026-12-11.csv`, tasks of version 2.0). Result (`results/pilot-summary.txt`, `analysis/figures/fig4-pilot-learning-curve.png`): times dropped sharply over the first 3 tasks and levelled off after task 3, so **3 practice tasks** are used; the **time cap is 45 s** (3 x the 14.9 s median). Accuracy was 96%, close to the ceiling, so for version 3.0 the hidden changes were made subtler and some requests now add or remove a rule. An earlier pilot with 4-rule tasks (version 1.0) was even closer to the ceiling and is not used. **Text track, 11 December 2026:** 2 participants with no programming experience (`data/pilot/pilot-2026-12-11-text.csv`, version 3.0). Accuracy on measured tasks was 81% side-by-side and 94% unified, so there is no ceiling effect. With all 5 pilots, the median correct time is 16.7 s, so the **time cap is now 55 s** (3 x median, rounded up to 5 s; 2 of 32 text-track times were above 45 s). The learning-curve rule pointed to 6 practice tasks on this noisy, mixed-version curve; 3 practice tasks are kept to limit session length, and the counterbalanced design spreads any remaining learning evenly over both layouts. This is reported as a deviation in the report.

Run at least 2 pilot participants per track with `?pilot=1`, put their files (or the sheet's `pilot` tab as CSV) in `data/pilot/`, then:

```bash
python3 analysis/pilot.py
```

The script plots each response time relative to the participant's typical time against its position in the session (`analysis/figures/fig4-pilot-learning-curve.png`). The practice count is the first position after which the median curve stays within 1.2 times the typical time for the next 2 tasks (between 2 and 6). The time cap is 3 times the median time of correct measured answers, rounded up to 5 s. The result is written to `results/pilot-summary.txt`.

Then set `PRACTICE_COUNT` in `app/config.js` and `time_cap_s` in `analysis/settings.json`, and do not change them again.

## 4. Analyse the data

```bash
python3 analysis/analysis.py
```

Cleaning rules, fixed before data collection:

| Rule | Effect |
| --- | --- |
| Participant did not complete all 16 measured tasks | Participant excluded |
| Careless responding: the same answer on all 16 tasks, or a median time below `careless_median_s` (3 s) | Participant excluded (rule added on 11 Dec, before the main data collection, after a pilot run answered Yes to every task in about 1.5 s) |
| Time below `min_time_s` (1 s) | Accidental click: task removed from accuracy and time |
| Tab hidden, or window out of focus for more than 2 s, during the task | Task removed from time, kept for accuracy |
| Time above `time_cap_s` | Task removed from time, kept for accuracy |
| Wrong answer | Task removed from the primary time analysis; kept in the sensitivity analysis |

Per participant and layout the script computes accuracy (%) and the median response time (s) of valid correct answers. It then writes:

| File | Content |
| --- | --- |
| `results/table1-sample.csv` | Participants per track and group, experience, preferences, role, age group and gender (report section 2.3) |
| `results/table2-results.csv` | Accuracy and response time per track and layout: five-number summary (min, Q1, median, Q3, max), mean, SD and 95% CI of the mean (report section 3.2) |
| `results/table3-tests.csv` | Paired t-tests (side-by-side minus unified) with 95% CI of the difference, Cohen's d_z, Shapiro-Wilk p of the differences, and Wilcoxon signed-rank as a check |
| `results/accuracy-by-truth.csv` | Detection of unintended changes vs acceptance of clean changes |
| `results/exclusions.csv` | Tasks removed by each rule, per layout |
| `results/per-participant.csv` | The paired values the tests use |
| `analysis/figures/fig0-design.png` | Design figure for report section 2.2, drawn by `python3 tools/design_figure.py` |
| `analysis/figures/fig1-accuracy.png` | Accuracy per participant and layout |
| `analysis/figures/fig2-response-time.png` | Median response time per participant and layout |
| `analysis/figures/fig3-speed-accuracy.png` | Accuracy against time |

Results are rounded to the precision they can support: times in seconds with 1 decimal, accuracy in % with no decimals, test statistics and effect sizes with 2 decimals, p-values with 3 decimals.

To try the analysis without real data:

```bash
python3 tests/simulate.py /tmp/sim/main 24
python3 analysis/analysis.py --data /tmp/sim/main --results /tmp/sim/results --figures /tmp/sim/figures
```

Simulated files are for testing only and must never be placed in `data/`.

## 5. Environment

To be filled in when the data is collected: the computer and browser used for in-person sessions, the browsers recorded in `user_agent`, and the Python, pandas, scipy and matplotlib versions (tested with Python 3.13, pandas 3.0.5, scipy 1.18.1, matplotlib 3.11.2).
