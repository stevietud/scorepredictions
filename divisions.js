// Puts every division into one shape for the model.
const DIVS = (() => {
  const pl = {
    id: "premier-league", name: "Premier League", tier: "Tier 1",
    asOf: "after matchweek 15 (stats 15 to 17 Dec)",
    teams: PL.teams.map(t => ({ name: t[0], code: t[1], P: t[2], W: t[3], D: t[4], L: t[5], GF: t[6], GA: t[7], Pts: t[8], form: t[9],
      xgpg: (t[10] + t[12] + t[14]) / 3 / t[2], xgapg: (t[11] + t[13] + t[15]) / 3 / t[2] })),
    fixtures: PL.fixtures, absences: PL.absences,
    rounds: [[16, "Matchweek 16", "19–21 Dec"], [17, "Matchweek 17", "Boxing Day"], [18, "Matchweek 18", "29–30 Dec"], [19, "Matchweek 19", "New Year"]],
    data: "xG is the average of three trackers: xgstat (Opta-based), FPL Dave and OddAlerts. Injuries and suspensions from Squawka and Fantasy Football Scout are included.",
    sources: [["FPL Dave", "https://www.fpldave.com/premier-league/table", "table, results, form, xG"], ["xgstat", "https://www.xgstat.com/competitions/premier-league/2026-2027/teams/standings", "xG and xGA"], ["OddAlerts", "https://www.oddalerts.com/xg/premier-league", "xG and xGA"], ["Squawka injuries", "https://www.squawka.com/us/epl-premier-league/premier-league-injuries-and-suspensions/", "absences"], ["Fantasy Football Scout", "https://www.fantasyfootballscout.co.uk/2026/12/17/fpl-gameweek-16-team-news-thursdays-live-injury-updates-2", "team news"], ["NBC Sports", "https://www.nbcsports.com/soccer/news/premier-league-festive-fixtures-how-to-watch-dates-details-as-holiday-season-arrives", "festive fixtures"]]
  };
  const efl = (k, id, name, tier, asOf, slug, statz) => ({
    id, name, tier, asOf,
    teams: EFL[k].teams.map(t => ({ name: t[0], code: t[0], P: t[1], W: t[2], D: t[3], L: t[4], GF: t[5], GA: t[6], Pts: t[7], form: t[8], xgpg: t[9], xgapg: t[10] })),
    fixtures: EFL[k].fixtures, absences: null,
    rounds: [[1, "Pre-Christmas", "17–22 Dec"], [2, "Boxing Day", "26 Dec"], [3, "29 December", "29 Dec"], [4, "New Year", "1–2 Jan"]],
    data: "xG comes from one tracker, statz.ai, because the other xG sites either don't cover this division or couldn't be read. There's no reliable injury tracker for this division, so absences aren't counted. " + EFL[k].note,
    sources: [["Football Web Pages table", `https://www.footballwebpages.co.uk/${slug}/league-table`, "table"], ["Football Web Pages form", `https://www.footballwebpages.co.uk/${slug}/form-guide`, "last-5 form"], ["Football Web Pages fixtures", `https://www.footballwebpages.co.uk/${slug}/fixtures-results/december`, "December and January fixtures"], ["statz.ai", `https://statz.ai/competitions/${statz}/xg`, "xG and xGA"]]
  });
  return [pl,
    efl("CH", "championship", "Championship", "Tier 2", "after 21 games (table 13 Dec, xG 13 Dec)", "championship", "championship"),
    efl("L1", "league-one", "League One", "Tier 3", "after 17 to 19 games (table 15 Dec, xG 15 Dec)", "league-one", "league-one"),
    efl("L2", "league-two", "League Two", "Tier 4", "after 18 to 19 games (table 15 Dec, xG 15 Dec)", "league-two", "league-two")];
})();
