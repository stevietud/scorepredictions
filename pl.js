// Snapshot of public stats, 2026/27 Premier League after matchweek 15 (collected 17 Dec 2026).
// Fields: name, short, P, W, D, L, GF, GA, Pts, last5 (oldest→newest),
// xG/xGA from xgstat.com (Opta-based), fpldave.com, oddalerts.com
const PL = {
asOf: "17 Dec 2026, after matchweek 15",
teams: [
["Arsenal","ARS",15,10,4,1,25,12,34,"DDDDW",31,19,27.2,15.0,29.45,17.18],
["Manchester City","MCI",15,8,4,3,30,20,28,"DDWDD",34,21,29.9,19.6,29.08,17.59],
["Brighton","BHA",15,8,3,4,28,11,27,"LLDDW",32,23,28.5,20.3,29.05,21.14],
["Liverpool","LIV",15,7,5,3,21,15,26,"WDWLD",32,19,27.7,19.2,29.54,20.76],
["Brentford","BRE",15,6,7,2,28,13,25,"WWDDW",27,32,25.3,24.7,25.59,27.33],
["Hull City","HUL",15,6,6,3,21,14,24,"WWDWW",20,25,16.8,22.1,16.76,22.97],
["Leeds United","LEE",15,6,6,3,19,12,24,"WWLWD",23,19,21.8,17.6,20.85,17.78],
["Chelsea","CHE",15,7,2,6,30,27,23,"LLWWD",27,27,22.2,24.1,21.81,23.60],
["Aston Villa","AVL",15,5,7,3,27,23,22,"DDWDW",27,27,24.0,23.3,22.38,24.78],
["Newcastle United","NEW",15,6,4,5,21,20,22,"DWWLW",21,31,18.6,23.2,19.93,25.49],
["Bournemouth","BOU",15,6,4,5,21,21,22,"WWDLL",28,23,27.5,20.6,25.61,20.70],
["Tottenham Hotspur","TOT",15,5,5,5,16,15,20,"WWDDL",25,22,20.1,16.2,23.05,17.50],
["Everton","EVE",15,4,6,5,17,21,18,"LDLDL",24,26,20.1,23.7,20.11,25.16],
["Nottingham Forest","NFO",15,3,6,6,15,20,15,"LWDDD",27,22,24.2,20.9,24.15,20.98],
["Coventry City","COV",15,5,0,10,16,33,15,"WLWLL",17,32,16.4,26.3,16.92,26.35],
["Fulham","FUL",15,2,7,6,15,20,13,"DLDDL",28,25,21.4,22.5,23.16,21.62],
["Sunderland","SUN",15,3,4,8,12,23,13,"DLLWD",22,26,20.7,24.9,21.11,23.43],
["Ipswich Town","IPS",15,3,3,9,18,31,12,"LDLLL",19,33,17.1,28.7,16.57,27.41],
["Manchester United","MUN",15,2,5,8,19,32,11,"LLLWL",31,29,27.5,29.7,27.08,25.82],
["Crystal Palace","CRY",15,3,2,10,20,36,11,"LLLDW",22,36,20.4,31.8,18.62,33.23]
],
// Absences (Squawka tracker 16 Dec, FFS team news 17 Dec). "until" = expected return date.
// kind: atk lowers the team's attack, def raises goals conceded. size = Claude's estimate of impact; doubts count half.
absences: [
["ARS","Bukayo Saka","2026-12-30","atk",.05,0],["ARS","Martín Zubimendi","2026-12-20","def",.02,1],
["LIV","Hugo Ekitike","2027-01-16","atk",.05,0],["LIV","Ryan Gravenberch","2026-12-26","def",.02,0],["LIV","Virgil van Dijk","2026-12-19","def",.04,1],["LIV","Wataru Endo","2027-01-16","def",.01,0],["LIV","Conor Bradley","2027-01-02","def",.01,0],
["MUN","Benjamin Šeško","2027-01-02","atk",.04,0],["MUN","Matheus Cunha","2026-12-20","atk",.04,1],["MUN","Lisandro Martínez","2026-12-20","def",.03,0],["MUN","Leny Yoro","2027-01-02","def",.02,0],["MUN","Matthijs de Ligt","2026-12-20","def",.03,1],["MUN","Manuel Ugarte","2027-04-03","def",.01,0],["MUN","Carlos Baleba","2026-12-20","def",.02,0],
["TOT","Xavi Simons","2027-04-10","atk",.04,0],["TOT","Wilson Odobert","2027-02-20","atk",.02,0],["TOT","Savio","2027-01-31","atk",.02,0],["TOT","Sandro Tonali","2026-12-19","def",.02,1],["TOT","Jan Paul van Hecke","2026-12-19","def",.02,1],
["BHA","Evan Ferguson","2027-01-16","atk",.03,0],["BHA","Kaoru Mitoma","2026-12-26","atk",.03,0],["BHA","Lewis Dunk","2026-12-20","def",.03,0],
["CHE","Reece James","2027-01-03","def",.02,0],["CHE","Jorrel Hato","2027-01-03","def",.01,0],["CHE","João Pedro","2026-12-21","atk",.05,1],["CHE","Moisés Caicedo","2026-12-21","def",.03,1],["CHE","Emmanuel Emegha","2027-06-01","atk",.01,0],
["BRE","Nathan Collins","2026-12-26","def",.02,0],["BRE","Aaron Hickey","2026-12-26","def",.01,0],["BRE","Jannik Schuster","2026-12-26","def",.01,0],["BRE","Callum Wilson","2026-12-26","atk",.02,0],["BRE","Rico Henry","2027-01-02","def",.01,0],
["AVL","Amadou Onana","2027-06-01","def",.02,0],["AVL","Leon Goretzka","2027-06-01","def",.01,0],
["BOU","Alex Tóth","2027-02-06","def",.01,0],["BOU","Juanlu Sánchez","2027-02-20","def",.01,0],
["NEW","Valentino Livramento","2027-01-03","def",.02,0],
["CRY","Ismaïla Sarr","2027-01-02","atk",.04,0],
["HUL","Hidemasa Morita","2027-01-09","def",.01,0],["HUL","Elliot Stroud","2027-01-16","atk",.01,0],
["SUN","Daniel Ballard","2026-12-26","def",.03,0],["SUN","Romaine Mundle","2026-12-26","atk",.02,0],["SUN","Granit Xhaka","2026-12-20","def",.03,1],
["FUL","Emile Smith Rowe","2026-12-26","atk",.02,0],["FUL","Oscar Bobb","2027-02-06","atk",.01,0],
["COV","Haji Wright","2026-12-27","atk",.03,0],["COV","Taiwo Awoniyi","2027-01-16","atk",.02,0],
["LEE","Brenden Aaronson","2027-03-13","atk",.02,0],["LEE","Noah Okafor","2026-12-29","atk",.01,0],
["NFO","James McAtee","2027-01-02","atk",.02,0],["MCI","Mateo Kovačić","2027-01-03","def",.01,0],
["EVE","Christian Nørgaard","2027-04-10","def",.02,0],["IPS","Exequiel Palacios","2026-12-26","def",.01,0]
],
// Fixtures, UK times (NBC Sports festive schedule, converted from ET)
fixtures: [
[16,"2026-12-19","12:30","BRE","NEW"],[16,"2026-12-19","15:00","BOU","COV"],[16,"2026-12-19","15:00","LEE","FUL"],[16,"2026-12-19","15:00","MCI","HUL"],[16,"2026-12-19","17:30","LIV","TOT"],
[16,"2026-12-20","14:00","BHA","IPS"],[16,"2026-12-20","14:00","SUN","CRY"],[16,"2026-12-20","14:00","NFO","EVE"],[16,"2026-12-20","16:30","ARS","MUN"],[16,"2026-12-21","20:00","CHE","AVL"],
[17,"2026-12-26","12:30","AVL","LEE"],[17,"2026-12-26","15:00","EVE","SUN"],[17,"2026-12-26","15:00","FUL","BHA"],[17,"2026-12-26","15:00","IPS","BRE"],[17,"2026-12-26","15:00","TOT","BOU"],[17,"2026-12-26","17:30","HUL","LIV"],[17,"2026-12-26","20:00","NEW","MCI"],
[17,"2026-12-27","14:00","COV","CHE"],[17,"2026-12-27","16:30","MUN","NFO"],[17,"2026-12-27","19:00","CRY","ARS"],
[18,"2026-12-29","19:30","HUL","LEE"],[18,"2026-12-29","19:30","TOT","BHA"],[18,"2026-12-29","20:15","EVE","MCI"],
[18,"2026-12-30","19:30","COV","BRE"],[18,"2026-12-30","19:30","CRY","BOU"],[18,"2026-12-30","19:30","FUL","ARS"],[18,"2026-12-30","19:30","MUN","SUN"],[18,"2026-12-30","19:30","NEW","NFO"],[18,"2026-12-30","20:15","AVL","LIV"],[18,"2026-12-30","20:15","IPS","CHE"],
[19,"2027-01-01","20:00","LEE","EVE"],[19,"2027-01-02","12:30","BHA","MUN"],[19,"2027-01-02","15:00","ARS","IPS"],[19,"2027-01-02","15:00","BRE","CRY"],[19,"2027-01-02","15:00","LIV","COV"],[19,"2027-01-02","15:00","NFO","FUL"],[19,"2027-01-02","15:00","SUN","HUL"],[19,"2027-01-02","17:30","BOU","AVL"],
[19,"2027-01-03","14:00","CHE","NEW"],[19,"2027-01-03","16:30","MCI","TOT"]
]
};
