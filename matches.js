// ─── 2026 FIFA World Cup Match Schedule ───────────────────────────────────────
// All times in UTC. Source: NBC Sports / official FIFA schedule (June 2026)
// Games before 5am are shown on the previous day's schedule

const MATCHES = [

  // ── GROUP A ──────────────────────────────────────────────────────────────────
  { id: 1,  date: '2026-06-11T19:00:00Z', home: 'Mexico',      away: 'South Africa', venue: 'Estadio Azteca, Mexico City',           stage: 'Group A' },
  { id: 2,  date: '2026-06-12T02:00:00Z', home: 'South Korea', away: 'Czechia',      venue: 'Estadio Akron, Guadalajara',            stage: 'Group A' },
  { id: 3,  date: '2026-06-18T16:00:00Z', home: 'Czechia',     away: 'South Africa', venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Group A' },
  { id: 4,  date: '2026-06-19T01:00:00Z', home: 'Mexico',      away: 'South Korea',  venue: 'Estadio Akron, Guadalajara',            stage: 'Group A' },
  { id: 5,  date: '2026-06-25T01:00:00Z', home: 'Czechia',     away: 'Mexico',       venue: 'Estadio Azteca, Mexico City',           stage: 'Group A' },
  { id: 6,  date: '2026-06-25T01:00:00Z', home: 'South Africa', away: 'South Korea', venue: 'Estadio BBVA, Monterrey',               stage: 'Group A' },

  // ── GROUP B ──────────────────────────────────────────────────────────────────
  { id: 7,  date: '2026-06-12T19:00:00Z', home: 'Canada',      away: 'Bosnia and Herzegovina', venue: 'BMO Field, Toronto',          stage: 'Group B' },
  { id: 8,  date: '2026-06-13T19:00:00Z', home: 'Qatar',       away: 'Switzerland',  venue: "Levi's Stadium, San Francisco Bay",     stage: 'Group B' },
  { id: 9,  date: '2026-06-18T19:00:00Z', home: 'Switzerland', away: 'Bosnia and Herzegovina', venue: 'SoFi Stadium, Los Angeles',  stage: 'Group B' },
  { id: 10, date: '2026-06-18T22:00:00Z', home: 'Canada',      away: 'Qatar',        venue: 'BC Place, Vancouver',                  stage: 'Group B' },
  { id: 11, date: '2026-06-24T19:00:00Z', home: 'Switzerland', away: 'Canada',       venue: 'BC Place, Vancouver',                  stage: 'Group B' },
  { id: 12, date: '2026-06-24T19:00:00Z', home: 'Bosnia and Herzegovina', away: 'Qatar', venue: 'Lumen Field, Seattle',             stage: 'Group B' },

  // ── GROUP C ──────────────────────────────────────────────────────────────────
  { id: 13, date: '2026-06-13T22:00:00Z', home: 'Brazil',      away: 'Morocco',      venue: 'MetLife Stadium, New York/New Jersey',  stage: 'Group C' },
  { id: 14, date: '2026-06-14T01:00:00Z', home: 'Haiti',       away: 'Scotland',     venue: 'Gillette Stadium, Boston',             stage: 'Group C' },
  { id: 15, date: '2026-06-19T22:00:00Z', home: 'Scotland',    away: 'Morocco',      venue: 'Gillette Stadium, Boston',             stage: 'Group C' },
  { id: 16, date: '2026-06-20T01:00:00Z', home: 'Brazil',      away: 'Haiti',        venue: 'Lincoln Financial Field, Philadelphia', stage: 'Group C' },
  { id: 17, date: '2026-06-24T22:00:00Z', home: 'Scotland',    away: 'Brazil',       venue: 'Hard Rock Stadium, Miami',             stage: 'Group C' },
  { id: 18, date: '2026-06-24T22:00:00Z', home: 'Morocco',     away: 'Haiti',        venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Group C' },

  // ── GROUP D ──────────────────────────────────────────────────────────────────
  { id: 19, date: '2026-06-13T01:00:00Z', home: 'USA',         away: 'Paraguay',     venue: 'SoFi Stadium, Los Angeles',            stage: 'Group D' },
  { id: 20, date: '2026-06-13T04:00:00Z', home: 'Australia',   away: 'Turkiye',      venue: 'BC Place, Vancouver',                  stage: 'Group D' },
  { id: 21, date: '2026-06-19T19:00:00Z', home: 'USA',         away: 'Australia',    venue: 'Lumen Field, Seattle',                 stage: 'Group D' },
  { id: 22, date: '2026-06-20T04:00:00Z', home: 'Turkiye',     away: 'Paraguay',     venue: "Levi's Stadium, San Francisco Bay",     stage: 'Group D' },
  { id: 23, date: '2026-06-26T02:00:00Z', home: 'Turkiye',     away: 'USA',          venue: 'SoFi Stadium, Los Angeles',            stage: 'Group D' },
  { id: 24, date: '2026-06-26T02:00:00Z', home: 'Paraguay',    away: 'Australia',    venue: "Levi's Stadium, San Francisco Bay",     stage: 'Group D' },

  // ── GROUP E ──────────────────────────────────────────────────────────────────
  { id: 25, date: '2026-06-14T17:00:00Z', home: 'Germany',     away: 'Curaçao',      venue: 'NRG Stadium, Houston',                 stage: 'Group E' },
  { id: 26, date: '2026-06-14T23:00:00Z', home: 'Ivory Coast', away: 'Ecuador',      venue: 'Lincoln Financial Field, Philadelphia', stage: 'Group E' },
  { id: 27, date: '2026-06-20T20:00:00Z', home: 'Germany',     away: 'Ivory Coast',  venue: 'BMO Field, Toronto',                   stage: 'Group E' },
  { id: 28, date: '2026-06-21T00:00:00Z', home: 'Ecuador',     away: 'Curaçao',      venue: 'Arrowhead Stadium, Kansas City',       stage: 'Group E' },
  { id: 29, date: '2026-06-25T20:00:00Z', home: 'Ecuador',     away: 'Germany',      venue: 'MetLife Stadium, New York/New Jersey',  stage: 'Group E' },
  { id: 30, date: '2026-06-25T20:00:00Z', home: 'Curaçao',     away: 'Ivory Coast',  venue: 'Lincoln Financial Field, Philadelphia', stage: 'Group E' },

  // ── GROUP F ──────────────────────────────────────────────────────────────────
  { id: 31, date: '2026-06-14T20:00:00Z', home: 'Netherlands', away: 'Japan',        venue: 'AT&T Stadium, Dallas',                 stage: 'Group F' },
  { id: 32, date: '2026-06-15T02:00:00Z', home: 'Sweden',      away: 'Tunisia',      venue: 'Estadio BBVA, Monterrey',              stage: 'Group F' },
  { id: 33, date: '2026-06-20T17:00:00Z', home: 'Netherlands', away: 'Sweden',       venue: 'NRG Stadium, Houston',                 stage: 'Group F' },
  { id: 34, date: '2026-06-21T04:00:00Z', home: 'Tunisia',     away: 'Japan',        venue: 'Estadio BBVA, Monterrey',              stage: 'Group F' },
  { id: 35, date: '2026-06-25T23:00:00Z', home: 'Japan',       away: 'Sweden',       venue: 'AT&T Stadium, Dallas',                 stage: 'Group F' },
  { id: 36, date: '2026-06-25T23:00:00Z', home: 'Tunisia',     away: 'Netherlands',  venue: 'Arrowhead Stadium, Kansas City',       stage: 'Group F' },

  // ── GROUP G ──────────────────────────────────────────────────────────────────
  { id: 37, date: '2026-06-16T01:00:00Z', home: 'Iran',        away: 'New Zealand',  venue: 'SoFi Stadium, Los Angeles',            stage: 'Group G' },
  { id: 38, date: '2026-06-15T19:00:00Z', home: 'Belgium',     away: 'Egypt',        venue: 'Lumen Field, Seattle',                 stage: 'Group G' },
  { id: 39, date: '2026-06-21T19:00:00Z', home: 'Belgium',     away: 'Iran',         venue: 'SoFi Stadium, Los Angeles',            stage: 'Group G' },
  { id: 40, date: '2026-06-22T01:00:00Z', home: 'New Zealand', away: 'Egypt',        venue: 'BC Place, Vancouver',                  stage: 'Group G' },
  { id: 41, date: '2026-06-27T03:00:00Z', home: 'Egypt',       away: 'Iran',         venue: 'Lumen Field, Seattle',                 stage: 'Group G' },
  { id: 42, date: '2026-06-27T03:00:00Z', home: 'New Zealand', away: 'Belgium',      venue: 'BC Place, Vancouver',                  stage: 'Group G' },

  // ── GROUP H ──────────────────────────────────────────────────────────────────
  { id: 43, date: '2026-06-15T16:00:00Z', home: 'Spain',       away: 'Cabo Verde',   venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Group H' },
  { id: 44, date: '2026-06-15T22:00:00Z', home: 'Saudi Arabia', away: 'Uruguay',     venue: 'Hard Rock Stadium, Miami',             stage: 'Group H' },
  { id: 45, date: '2026-06-21T16:00:00Z', home: 'Spain',       away: 'Saudi Arabia', venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Group H' },
  { id: 46, date: '2026-06-21T22:00:00Z', home: 'Uruguay',     away: 'Cabo Verde',   venue: 'Hard Rock Stadium, Miami',             stage: 'Group H' },
  { id: 47, date: '2026-06-27T00:00:00Z', home: 'Cabo Verde',  away: 'Saudi Arabia', venue: 'NRG Stadium, Houston',                 stage: 'Group H' },
  { id: 48, date: '2026-06-27T00:00:00Z', home: 'Uruguay',     away: 'Spain',        venue: 'Estadio Akron, Guadalajara',            stage: 'Group H' },

  // ── GROUP I ──────────────────────────────────────────────────────────────────
  { id: 49, date: '2026-06-16T19:00:00Z', home: 'France',      away: 'Senegal',      venue: 'MetLife Stadium, New York/New Jersey',  stage: 'Group I' },
  { id: 50, date: '2026-06-16T22:00:00Z', home: 'Iraq',        away: 'Norway',       venue: 'Gillette Stadium, Boston',             stage: 'Group I' },
  { id: 51, date: '2026-06-22T21:00:00Z', home: 'France',      away: 'Iraq',         venue: 'Lincoln Financial Field, Philadelphia', stage: 'Group I' },
  { id: 52, date: '2026-06-23T00:00:00Z', home: 'Norway',      away: 'Senegal',      venue: 'MetLife Stadium, New York/New Jersey',  stage: 'Group I' },
  { id: 53, date: '2026-06-26T19:00:00Z', home: 'Norway',      away: 'France',       venue: 'Gillette Stadium, Boston',             stage: 'Group I' },
  { id: 54, date: '2026-06-26T19:00:00Z', home: 'Senegal',     away: 'Iraq',         venue: 'BMO Field, Toronto',                   stage: 'Group I' },

  // ── GROUP J ──────────────────────────────────────────────────────────────────
  { id: 55, date: '2026-06-17T01:00:00Z', home: 'Argentina',   away: 'Algeria',      venue: 'Arrowhead Stadium, Kansas City',       stage: 'Group J' },
  { id: 56, date: '2026-06-17T04:00:00Z', home: 'Austria',     away: 'Jordan',       venue: "Levi's Stadium, San Francisco Bay",     stage: 'Group J' },
  { id: 57, date: '2026-06-22T17:00:00Z', home: 'Argentina',   away: 'Austria',      venue: 'AT&T Stadium, Dallas',                 stage: 'Group J' },
  { id: 58, date: '2026-06-23T03:00:00Z', home: 'Jordan',      away: 'Algeria',      venue: "Levi's Stadium, San Francisco Bay",     stage: 'Group J' },
  { id: 59, date: '2026-06-28T02:00:00Z', home: 'Algeria',     away: 'Austria',      venue: 'Arrowhead Stadium, Kansas City',       stage: 'Group J' },
  { id: 60, date: '2026-06-28T02:00:00Z', home: 'Jordan',      away: 'Argentina',    venue: 'AT&T Stadium, Dallas',                 stage: 'Group J' },

  // ── GROUP K ──────────────────────────────────────────────────────────────────
  { id: 61, date: '2026-06-17T17:00:00Z', home: 'Portugal',    away: 'DR Congo',     venue: 'NRG Stadium, Houston',                 stage: 'Group K' },
  { id: 62, date: '2026-06-18T02:00:00Z', home: 'Uzbekistan',  away: 'Colombia',     venue: 'Estadio Azteca, Mexico City',           stage: 'Group K' },
  { id: 63, date: '2026-06-23T17:00:00Z', home: 'Portugal',    away: 'Uzbekistan',   venue: 'NRG Stadium, Houston',                 stage: 'Group K' },
  { id: 64, date: '2026-06-24T02:00:00Z', home: 'Colombia',    away: 'DR Congo',     venue: 'Estadio Akron, Guadalajara',            stage: 'Group K' },
  { id: 65, date: '2026-06-27T23:30:00Z', home: 'Colombia',    away: 'Portugal',     venue: 'Hard Rock Stadium, Miami',             stage: 'Group K' },
  { id: 66, date: '2026-06-27T23:30:00Z', home: 'DR Congo',    away: 'Uzbekistan',   venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Group K' },

  // ── GROUP L ──────────────────────────────────────────────────────────────────
  { id: 67, date: '2026-06-17T20:00:00Z', home: 'England',     away: 'Croatia',      venue: 'AT&T Stadium, Dallas',                 stage: 'Group L' },
  { id: 68, date: '2026-06-17T23:00:00Z', home: 'Ghana',       away: 'Panama',       venue: 'BMO Field, Toronto',                   stage: 'Group L' },
  { id: 69, date: '2026-06-23T20:00:00Z', home: 'England',     away: 'Ghana',        venue: 'Gillette Stadium, Boston',             stage: 'Group L' },
  { id: 70, date: '2026-06-23T23:00:00Z', home: 'Panama',      away: 'Croatia',      venue: 'BMO Field, Toronto',                   stage: 'Group L' },
  { id: 71, date: '2026-06-27T21:00:00Z', home: 'Panama',      away: 'England',      venue: 'MetLife Stadium, New York/New Jersey',  stage: 'Group L' },
  { id: 72, date: '2026-06-27T21:00:00Z', home: 'Croatia',     away: 'Ghana',        venue: 'Lincoln Financial Field, Philadelphia', stage: 'Group L' },

  // ── ROUND OF 32 ───────────────────────────────────────────────────────────────
  { id: 73, date: '2026-06-28T19:00:00Z', home: 'Runner-up Group A', away: 'Runner-up Group B', venue: 'SoFi Stadium, Los Angeles',             stage: 'Round of 32' },
  { id: 74, date: '2026-06-29T17:00:00Z', home: 'Winner Group C',    away: 'Runner-up Group F',  venue: 'NRG Stadium, Houston',                  stage: 'Round of 32' },
  { id: 75, date: '2026-06-29T20:30:00Z', home: 'Winner Group E',    away: '3rd Group A/B/C/D/F', venue: 'Gillette Stadium, Boston',             stage: 'Round of 32' },
  { id: 76, date: '2026-06-30T01:00:00Z', home: 'Winner Group F',    away: 'Runner-up Group C',  venue: 'Estadio BBVA, Monterrey',               stage: 'Round of 32' },
  { id: 77, date: '2026-06-30T17:00:00Z', home: 'Runner-up Group E', away: 'Runner-up Group I',  venue: 'AT&T Stadium, Dallas',                  stage: 'Round of 32' },
  { id: 78, date: '2026-06-30T21:00:00Z', home: 'Winner Group I',    away: '3rd Group C/D/F/G/H', venue: 'MetLife Stadium, New York/New Jersey', stage: 'Round of 32' },
  { id: 79, date: '2026-07-01T01:00:00Z', home: 'Winner Group A',    away: '3rd Group C/E/F/H/I', venue: 'Estadio Azteca, Mexico City',           stage: 'Round of 32' },
  { id: 80, date: '2026-07-01T16:00:00Z', home: 'Winner Group L',    away: '3rd Group E/H/I/J/K', venue: 'Mercedes-Benz Stadium, Atlanta',        stage: 'Round of 32' },
  { id: 81, date: '2026-07-01T20:00:00Z', home: 'Winner Group G',    away: '3rd Group A/E/H/I/J', venue: 'Lumen Field, Seattle',                  stage: 'Round of 32' },
  { id: 82, date: '2026-07-02T00:00:00Z', home: 'Winner Group D',    away: '3rd Group B/E/F/I/J', venue: "Levi's Stadium, San Francisco Bay",      stage: 'Round of 32' },
  { id: 83, date: '2026-07-02T19:00:00Z', home: 'Winner Group H',    away: 'Runner-up Group J',   venue: 'SoFi Stadium, Los Angeles',             stage: 'Round of 32' },
  { id: 84, date: '2026-07-02T23:00:00Z', home: 'Runner-up Group K', away: 'Runner-up Group L',   venue: 'BMO Field, Toronto',                    stage: 'Round of 32' },
  { id: 85, date: '2026-07-03T03:00:00Z', home: 'Winner Group B',    away: '3rd Group E/F/G/I/J', venue: 'BC Place, Vancouver',                   stage: 'Round of 32' },
  { id: 86, date: '2026-07-03T18:00:00Z', home: 'Runner-up Group D', away: 'Runner-up Group G',   venue: 'AT&T Stadium, Dallas',                  stage: 'Round of 32' },
  { id: 87, date: '2026-07-03T22:00:00Z', home: 'Winner Group J',    away: 'Runner-up Group H',   venue: 'Hard Rock Stadium, Miami',              stage: 'Round of 32' },
  { id: 88, date: '2026-07-04T01:30:00Z', home: 'Winner Group K',    away: '3rd Group D/E/I/J/L', venue: 'Arrowhead Stadium, Kansas City',        stage: 'Round of 32' },

  // ── ROUND OF 16 ───────────────────────────────────────────────────────────────
  { id: 89,  date: '2026-07-07T19:00:00Z', home: 'Winner M73', away: 'Winner M74', venue: 'MetLife Stadium, New York/New Jersey', stage: 'Round of 16' },
  { id: 90,  date: '2026-07-07T23:00:00Z', home: 'Winner M75', away: 'Winner M76', venue: 'AT&T Stadium, Dallas',                stage: 'Round of 16' },
  { id: 91,  date: '2026-07-08T19:00:00Z', home: 'Winner M77', away: 'Winner M78', venue: 'SoFi Stadium, Los Angeles',           stage: 'Round of 16' },
  { id: 92,  date: '2026-07-08T23:00:00Z', home: 'Winner M79', away: 'Winner M80', venue: 'NRG Stadium, Houston',                stage: 'Round of 16' },
  { id: 93,  date: '2026-07-09T19:00:00Z', home: 'Winner M81', away: 'Winner M82', venue: 'Hard Rock Stadium, Miami',            stage: 'Round of 16' },
  { id: 94,  date: '2026-07-09T23:00:00Z', home: 'Winner M83', away: 'Winner M84', venue: 'BC Place, Vancouver',                 stage: 'Round of 16' },
  { id: 95,  date: '2026-07-10T19:00:00Z', home: 'Winner M85', away: 'Winner M86', venue: 'Lumen Field, Seattle',                stage: 'Round of 16' },
  { id: 96,  date: '2026-07-10T23:00:00Z', home: 'Winner M87', away: 'Winner M88', venue: 'Gillette Stadium, Boston',            stage: 'Round of 16' },

  // ── QUARTER-FINALS ────────────────────────────────────────────────────────────
  { id: 97,  date: '2026-07-14T19:00:00Z', home: 'Winner M89', away: 'Winner M90', venue: 'MetLife Stadium, New York/New Jersey', stage: 'Quarter-Final' },
  { id: 98,  date: '2026-07-14T23:00:00Z', home: 'Winner M91', away: 'Winner M92', venue: 'SoFi Stadium, Los Angeles',           stage: 'Quarter-Final' },
  { id: 99,  date: '2026-07-15T19:00:00Z', home: 'Winner M93', away: 'Winner M94', venue: 'AT&T Stadium, Dallas',                stage: 'Quarter-Final' },
  { id: 100, date: '2026-07-15T23:00:00Z', home: 'Winner M95', away: 'Winner M96', venue: 'NRG Stadium, Houston',                stage: 'Quarter-Final' },

  // ── SEMI-FINALS ───────────────────────────────────────────────────────────────
  { id: 101, date: '2026-07-15T23:00:00Z', home: 'Winner QF1', away: 'Winner QF2', venue: 'MetLife Stadium, New York/New Jersey', stage: 'Semi-Final' },
  { id: 102, date: '2026-07-16T23:00:00Z', home: 'Winner QF3', away: 'Winner QF4', venue: 'AT&T Stadium, Dallas',                stage: 'Semi-Final' },

  // ── THIRD PLACE ───────────────────────────────────────────────────────────────
  { id: 103, date: '2026-07-18T23:00:00Z', home: 'Loser SF1',  away: 'Loser SF2',  venue: 'Hard Rock Stadium, Miami',            stage: '3rd Place' },

  // ── FINAL ─────────────────────────────────────────────────────────────────────
  { id: 104, date: '2026-07-19T19:00:00Z', home: 'Winner SF1', away: 'Winner SF2', venue: 'MetLife Stadium, East Rutherford, NJ', stage: 'FINAL 🏆' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
// Games before 5am Sao Paulo time count as part of the PREVIOUS day's schedule

const SLEEP_HOUR = 5; // anything before 5am belongs to the previous day

function getShiftedDateStr(date, timezone) {
  // Subtract SLEEP_HOUR hours so that e.g. 2am becomes "yesterday" when grouped
  const shifted = new Date(date.getTime() - SLEEP_HOUR * 60 * 60 * 1000);
  return shifted.toLocaleDateString('en-CA', { timeZone: timezone });
}

function getAllMatches() { return MATCHES; }

function getTodayMatches(timezone = 'UTC') {
  const nowShifted = new Date(Date.now() - SLEEP_HOUR * 60 * 60 * 1000);
  const todayStr = nowShifted.toLocaleDateString('en-CA', { timeZone: timezone });
  return MATCHES.filter(m =>
    getShiftedDateStr(new Date(m.date), timezone) === todayStr
  ).sort((a, b) => new Date(a.date) - new Date(b.date));
}

function getUpcomingMatches(days = 3, timezone = 'UTC') {
  const now = new Date();
  const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  return MATCHES.filter(m => {
    const d = new Date(m.date);
    return d >= now && d <= future;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
}

function getMatchesByDate(dateStr, timezone = 'UTC') {
  return MATCHES.filter(m =>
    getShiftedDateStr(new Date(m.date), timezone) === dateStr
  ).sort((a, b) => new Date(a.date) - new Date(b.date));
}

module.exports = { getAllMatches, getTodayMatches, getUpcomingMatches, getMatchesByDate };
