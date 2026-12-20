// Kompletna arhiva F1 sezona (1950–2026) — Top 5 vozača u poretku svake sezone
const F1_SEZONE = [
  {
    godina: 1950,
    sampion: "Giuseppe Farina",
    vozaci: [
      { pozicija: 1, ime: "Giuseppe Farina", tim: "Alfa Romeo", drzava: "Italija", sampionGodine: true },
      { pozicija: 2, ime: "Juan Manuel Fangio", tim: "Alfa Romeo", drzava: "Argentina", sampionGodine: false },
      { pozicija: 3, ime: "Luigi Fagioli", tim: "Alfa Romeo", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Louis Rosier", tim: "Talbot-Lago", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Alberto Ascari", tim: "Ferrari", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1951,
    sampion: "Juan Manuel Fangio",
    vozaci: [
      { pozicija: 1, ime: "Juan Manuel Fangio", tim: "Alfa Romeo", drzava: "Argentina", sampionGodine: true },
      { pozicija: 2, ime: "Alberto Ascari", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 3, ime: "José Froilán González", tim: "Ferrari", drzava: "Argentina", sampionGodine: false },
      { pozicija: 4, ime: "Giuseppe Farina", tim: "Alfa Romeo", drzava: "Italija", sampionGodine: false },
      { pozicija: 5, ime: "Luigi Villoresi", tim: "Ferrari", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1952,
    sampion: "Alberto Ascari",
    vozaci: [
      { pozicija: 1, ime: "Alberto Ascari", tim: "Ferrari", drzava: "Italija", sampionGodine: true },
      { pozicija: 2, ime: "Giuseppe Farina", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 3, ime: "Piero Taruffi", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Rudi Fischer", tim: "Ferrari", drzava: "Švicarska", sampionGodine: false },
      { pozicija: 5, ime: "Mike Hawthorn", tim: "Cooper", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1953,
    sampion: "Alberto Ascari",
    vozaci: [
      { pozicija: 1, ime: "Alberto Ascari", tim: "Ferrari", drzava: "Italija", sampionGodine: true },
      { pozicija: 2, ime: "Juan Manuel Fangio", tim: "Maserati", drzava: "Argentina", sampionGodine: false },
      { pozicija: 3, ime: "Giuseppe Farina", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Mike Hawthorn", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Luigi Villoresi", tim: "Ferrari", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1954,
    sampion: "Juan Manuel Fangio",
    vozaci: [
      { pozicija: 1, ime: "Juan Manuel Fangio", tim: "Maserati / Mercedes", drzava: "Argentina", sampionGodine: true },
      { pozicija: 2, ime: "José Froilán González", tim: "Ferrari", drzava: "Argentina", sampionGodine: false },
      { pozicija: 3, ime: "Mike Hawthorn", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Maurice Trintignant", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Karl Kling", tim: "Mercedes", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 1955,
    sampion: "Juan Manuel Fangio",
    vozaci: [
      { pozicija: 1, ime: "Juan Manuel Fangio", tim: "Mercedes", drzava: "Argentina", sampionGodine: true },
      { pozicija: 2, ime: "Stirling Moss", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Eugenio Castellotti", tim: "Lancia / Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Maurice Trintignant", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Giuseppe Farina", tim: "Ferrari", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1956,
    sampion: "Juan Manuel Fangio",
    vozaci: [
      { pozicija: 1, ime: "Juan Manuel Fangio", tim: "Ferrari", drzava: "Argentina", sampionGodine: true },
      { pozicija: 2, ime: "Stirling Moss", tim: "Maserati", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Peter Collins", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Jean Behra", tim: "Maserati", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Pat Flaherty", tim: "Watson", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1957,
    sampion: "Juan Manuel Fangio",
    vozaci: [
      { pozicija: 1, ime: "Juan Manuel Fangio", tim: "Maserati", drzava: "Argentina", sampionGodine: true },
      { pozicija: 2, ime: "Stirling Moss", tim: "Vanwall", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Luigi Musso", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Mike Hawthorn", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Tony Brooks", tim: "Vanwall", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1958,
    sampion: "Mike Hawthorn",
    vozaci: [
      { pozicija: 1, ime: "Mike Hawthorn", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Stirling Moss", tim: "Vanwall", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Tony Brooks", tim: "Vanwall", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Roy Salvadori", tim: "Cooper", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Peter Collins", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1959,
    sampion: "Jack Brabham",
    vozaci: [
      { pozicija: 1, ime: "Jack Brabham", tim: "Cooper", drzava: "Australija", sampionGodine: true },
      { pozicija: 2, ime: "Tony Brooks", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Stirling Moss", tim: "Cooper / BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Phil Hill", tim: "Ferrari", drzava: "SAD", sampionGodine: false },
      { pozicija: 5, ime: "Maurice Trintignant", tim: "Cooper", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1960,
    sampion: "Jack Brabham",
    vozaci: [
      { pozicija: 1, ime: "Jack Brabham", tim: "Cooper", drzava: "Australija", sampionGodine: true },
      { pozicija: 2, ime: "Bruce McLaren", tim: "Cooper", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 3, ime: "Stirling Moss", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Innes Ireland", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Phil Hill", tim: "Ferrari", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1961,
    sampion: "Phil Hill",
    vozaci: [
      { pozicija: 1, ime: "Phil Hill", tim: "Ferrari", drzava: "SAD", sampionGodine: true },
      { pozicija: 2, ime: "Wolfgang von Trips", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Stirling Moss", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Dan Gurney", tim: "Porsche", drzava: "SAD", sampionGodine: false },
      { pozicija: 5, ime: "Richie Ginther", tim: "Ferrari", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1962,
    sampion: "Graham Hill",
    vozaci: [
      { pozicija: 1, ime: "Graham Hill", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Jim Clark", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Bruce McLaren", tim: "Cooper", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 4, ime: "John Surtees", tim: "Lola", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Dan Gurney", tim: "Porsche", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1963,
    sampion: "Jim Clark",
    vozaci: [
      { pozicija: 1, ime: "Jim Clark", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Graham Hill", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Richie Ginther", tim: "BRM", drzava: "SAD", sampionGodine: false },
      { pozicija: 4, ime: "John Surtees", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Dan Gurney", tim: "Brabham", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1964,
    sampion: "John Surtees",
    vozaci: [
      { pozicija: 1, ime: "John Surtees", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Graham Hill", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Jim Clark", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Lorenzo Bandini", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 5, ime: "Richie Ginther", tim: "BRM", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1965,
    sampion: "Jim Clark",
    vozaci: [
      { pozicija: 1, ime: "Jim Clark", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Graham Hill", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Jackie Stewart", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Dan Gurney", tim: "Brabham", drzava: "SAD", sampionGodine: false },
      { pozicija: 5, ime: "John Surtees", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1966,
    sampion: "Jack Brabham",
    vozaci: [
      { pozicija: 1, ime: "Jack Brabham", tim: "Brabham", drzava: "Australija", sampionGodine: true },
      { pozicija: 2, ime: "John Surtees", tim: "Ferrari / Cooper", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Jochen Rindt", tim: "Cooper", drzava: "Austrija", sampionGodine: false },
      { pozicija: 4, ime: "Denny Hulme", tim: "Brabham", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 5, ime: "Graham Hill", tim: "BRM", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1967,
    sampion: "Denny Hulme",
    vozaci: [
      { pozicija: 1, ime: "Denny Hulme", tim: "Brabham", drzava: "Novi Zeland", sampionGodine: true },
      { pozicija: 2, ime: "Jack Brabham", tim: "Brabham", drzava: "Australija", sampionGodine: false },
      { pozicija: 3, ime: "Jim Clark", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "John Surtees", tim: "Honda", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Chris Amon", tim: "Ferrari", drzava: "Novi Zeland", sampionGodine: false }
    ]
  },
  {
    godina: 1968,
    sampion: "Graham Hill",
    vozaci: [
      { pozicija: 1, ime: "Graham Hill", tim: "Lotus", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Jackie Stewart", tim: "Matra", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Denny Hulme", tim: "McLaren", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 4, ime: "Bruce McLaren", tim: "McLaren", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 5, ime: "Pedro Rodríguez", tim: "BRM", drzava: "Meksiko", sampionGodine: false }
    ]
  },
  {
    godina: 1969,
    sampion: "Jackie Stewart",
    vozaci: [
      { pozicija: 1, ime: "Jackie Stewart", tim: "Matra", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Jacky Ickx", tim: "Brabham", drzava: "Belgija", sampionGodine: false },
      { pozicija: 3, ime: "Bruce McLaren", tim: "McLaren", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 4, ime: "Jochen Rindt", tim: "Lotus", drzava: "Austrija", sampionGodine: false },
      { pozicija: 5, ime: "Jean-Pierre Beltoise", tim: "Matra", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1970,
    sampion: "Jochen Rindt",
    vozaci: [
      { pozicija: 1, ime: "Jochen Rindt", tim: "Lotus", drzava: "Austrija", sampionGodine: true },
      { pozicija: 2, ime: "Jacky Ickx", tim: "Ferrari", drzava: "Belgija", sampionGodine: false },
      { pozicija: 3, ime: "Clay Regazzoni", tim: "Ferrari", drzava: "Švicarska", sampionGodine: false },
      { pozicija: 4, ime: "Denny Hulme", tim: "McLaren", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 5, ime: "Jackie Stewart", tim: "March", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1971,
    sampion: "Jackie Stewart",
    vozaci: [
      { pozicija: 1, ime: "Jackie Stewart", tim: "Tyrrell", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Ronnie Peterson", tim: "March", drzava: "Švedska", sampionGodine: false },
      { pozicija: 3, ime: "François Cevert", tim: "Tyrrell", drzava: "Francuska", sampionGodine: false },
      { pozicija: 4, ime: "Jacky Ickx", tim: "Ferrari", drzava: "Belgija", sampionGodine: false },
      { pozicija: 5, ime: "Jo Siffert", tim: "BRM", drzava: "Švicarska", sampionGodine: false }
    ]
  },
  {
    godina: 1972,
    sampion: "Emerson Fittipaldi",
    vozaci: [
      { pozicija: 1, ime: "Emerson Fittipaldi", tim: "Lotus", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Jackie Stewart", tim: "Tyrrell", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Denny Hulme", tim: "McLaren", drzava: "Novi Zeland", sampionGodine: false },
      { pozicija: 4, ime: "Jacky Ickx", tim: "Ferrari", drzava: "Belgija", sampionGodine: false },
      { pozicija: 5, ime: "Peter Revson", tim: "McLaren", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1973,
    sampion: "Jackie Stewart",
    vozaci: [
      { pozicija: 1, ime: "Jackie Stewart", tim: "Tyrrell", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Emerson Fittipaldi", tim: "Lotus", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Ronnie Peterson", tim: "Lotus", drzava: "Švedska", sampionGodine: false },
      { pozicija: 4, ime: "François Cevert", tim: "Tyrrell", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Peter Revson", tim: "McLaren", drzava: "SAD", sampionGodine: false }
    ]
  },
  {
    godina: 1974,
    sampion: "Emerson Fittipaldi",
    vozaci: [
      { pozicija: 1, ime: "Emerson Fittipaldi", tim: "McLaren", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Clay Regazzoni", tim: "Ferrari", drzava: "Švicarska", sampionGodine: false },
      { pozicija: 3, ime: "Jody Scheckter", tim: "Tyrrell", drzava: "Južnoafrička Republika", sampionGodine: false },
      { pozicija: 4, ime: "Niki Lauda", tim: "Ferrari", drzava: "Austrija", sampionGodine: false },
      { pozicija: 5, ime: "Ronnie Peterson", tim: "Lotus", drzava: "Švedska", sampionGodine: false }
    ]
  },
  {
    godina: 1975,
    sampion: "Niki Lauda",
    vozaci: [
      { pozicija: 1, ime: "Niki Lauda", tim: "Ferrari", drzava: "Austrija", sampionGodine: true },
      { pozicija: 2, ime: "Emerson Fittipaldi", tim: "McLaren", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Carlos Reutemann", tim: "Brabham", drzava: "Argentina", sampionGodine: false },
      { pozicija: 4, ime: "James Hunt", tim: "Hesketh", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Clay Regazzoni", tim: "Ferrari", drzava: "Švicarska", sampionGodine: false }
    ]
  },
  {
    godina: 1976,
    sampion: "James Hunt",
    vozaci: [
      { pozicija: 1, ime: "James Hunt", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Niki Lauda", tim: "Ferrari", drzava: "Austrija", sampionGodine: false },
      { pozicija: 3, ime: "Jody Scheckter", tim: "Tyrrell", drzava: "Južnoafrička Republika", sampionGodine: false },
      { pozicija: 4, ime: "Patrick Depailler", tim: "Tyrrell", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Clay Regazzoni", tim: "Ferrari", drzava: "Švicarska", sampionGodine: false }
    ]
  },
  {
    godina: 1977,
    sampion: "Niki Lauda",
    vozaci: [
      { pozicija: 1, ime: "Niki Lauda", tim: "Ferrari", drzava: "Austrija", sampionGodine: true },
      { pozicija: 2, ime: "Jody Scheckter", tim: "Wolf", drzava: "Južnoafrička Republika", sampionGodine: false },
      { pozicija: 3, ime: "Mario Andretti", tim: "Lotus", drzava: "SAD", sampionGodine: false },
      { pozicija: 4, ime: "Carlos Reutemann", tim: "Ferrari", drzava: "Argentina", sampionGodine: false },
      { pozicija: 5, ime: "James Hunt", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1978,
    sampion: "Mario Andretti",
    vozaci: [
      { pozicija: 1, ime: "Mario Andretti", tim: "Lotus", drzava: "SAD", sampionGodine: true },
      { pozicija: 2, ime: "Ronnie Peterson", tim: "Lotus", drzava: "Švedska", sampionGodine: false },
      { pozicija: 3, ime: "Carlos Reutemann", tim: "Ferrari", drzava: "Argentina", sampionGodine: false },
      { pozicija: 4, ime: "Niki Lauda", tim: "Brabham", drzava: "Austrija", sampionGodine: false },
      { pozicija: 5, ime: "Patrick Depailler", tim: "Tyrrell", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1979,
    sampion: "Jody Scheckter",
    vozaci: [
      { pozicija: 1, ime: "Jody Scheckter", tim: "Ferrari", drzava: "Južnoafrička Republika", sampionGodine: true },
      { pozicija: 2, ime: "Gilles Villeneuve", tim: "Ferrari", drzava: "Kanada", sampionGodine: false },
      { pozicija: 3, ime: "Alan Jones", tim: "Williams", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Jacques Laffite", tim: "Ligier", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Clay Regazzoni", tim: "Williams", drzava: "Švicarska", sampionGodine: false }
    ]
  },
  {
    godina: 1980,
    sampion: "Alan Jones",
    vozaci: [
      { pozicija: 1, ime: "Alan Jones", tim: "Williams", drzava: "Australija", sampionGodine: true },
      { pozicija: 2, ime: "Nelson Piquet", tim: "Brabham", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Carlos Reutemann", tim: "Williams", drzava: "Argentina", sampionGodine: false },
      { pozicija: 4, ime: "Jacques Laffite", tim: "Ligier", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Didier Pironi", tim: "Ligier", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1981,
    sampion: "Nelson Piquet",
    vozaci: [
      { pozicija: 1, ime: "Nelson Piquet", tim: "Brabham", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Carlos Reutemann", tim: "Williams", drzava: "Argentina", sampionGodine: false },
      { pozicija: 3, ime: "Alan Jones", tim: "Williams", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Jacques Laffite", tim: "Ligier", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Alain Prost", tim: "Renault", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1982,
    sampion: "Keke Rosberg",
    vozaci: [
      { pozicija: 1, ime: "Keke Rosberg", tim: "Williams", drzava: "Finska", sampionGodine: true },
      { pozicija: 2, ime: "Didier Pironi", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 3, ime: "John Watson", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Alain Prost", tim: "Renault", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Niki Lauda", tim: "McLaren", drzava: "Austrija", sampionGodine: false }
    ]
  },
  {
    godina: 1983,
    sampion: "Nelson Piquet",
    vozaci: [
      { pozicija: 1, ime: "Nelson Piquet", tim: "Brabham", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Alain Prost", tim: "Renault", drzava: "Francuska", sampionGodine: false },
      { pozicija: 3, ime: "René Arnoux", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 4, ime: "Patrick Tambay", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Keke Rosberg", tim: "Williams", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 1984,
    sampion: "Niki Lauda",
    vozaci: [
      { pozicija: 1, ime: "Niki Lauda", tim: "McLaren", drzava: "Austrija", sampionGodine: true },
      { pozicija: 2, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: false },
      { pozicija: 3, ime: "Elio de Angelis", tim: "Lotus", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Michele Alboreto", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 5, ime: "Nelson Piquet", tim: "Brabham", drzava: "Brazil", sampionGodine: false }
    ]
  },
  {
    godina: 1985,
    sampion: "Alain Prost",
    vozaci: [
      { pozicija: 1, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: true },
      { pozicija: 2, ime: "Michele Alboreto", tim: "Ferrari", drzava: "Italija", sampionGodine: false },
      { pozicija: 3, ime: "Keke Rosberg", tim: "Williams", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Ayrton Senna", tim: "Lotus", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Elio de Angelis", tim: "Lotus", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1986,
    sampion: "Alain Prost",
    vozaci: [
      { pozicija: 1, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: true },
      { pozicija: 2, ime: "Nigel Mansell", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Nelson Piquet", tim: "Williams", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Ayrton Senna", tim: "Lotus", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Stefan Johansson", tim: "Ferrari", drzava: "Švedska", sampionGodine: false }
    ]
  },
  {
    godina: 1987,
    sampion: "Nelson Piquet",
    vozaci: [
      { pozicija: 1, ime: "Nelson Piquet", tim: "Williams", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Nigel Mansell", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Ayrton Senna", tim: "Lotus", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Stefan Johansson", tim: "McLaren", drzava: "Švedska", sampionGodine: false }
    ]
  },
  {
    godina: 1988,
    sampion: "Ayrton Senna",
    vozaci: [
      { pozicija: 1, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: false },
      { pozicija: 3, ime: "Gerhard Berger", tim: "Ferrari", drzava: "Austrija", sampionGodine: false },
      { pozicija: 4, ime: "Thierry Boutsen", tim: "Benetton", drzava: "Belgija", sampionGodine: false },
      { pozicija: 5, ime: "Michele Alboreto", tim: "Ferrari", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1989,
    sampion: "Alain Prost",
    vozaci: [
      { pozicija: 1, ime: "Alain Prost", tim: "McLaren", drzava: "Francuska", sampionGodine: true },
      { pozicija: 2, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Riccardo Patrese", tim: "Williams", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Nigel Mansell", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Thierry Boutsen", tim: "Williams", drzava: "Belgija", sampionGodine: false }
    ]
  },
  {
    godina: 1990,
    sampion: "Ayrton Senna",
    vozaci: [
      { pozicija: 1, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Alain Prost", tim: "Ferrari", drzava: "Francuska", sampionGodine: false },
      { pozicija: 3, ime: "Nelson Piquet", tim: "Benetton", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Gerhard Berger", tim: "McLaren", drzava: "Austrija", sampionGodine: false },
      { pozicija: 5, ime: "Nigel Mansell", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 1991,
    sampion: "Ayrton Senna",
    vozaci: [
      { pozicija: 1, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: true },
      { pozicija: 2, ime: "Nigel Mansell", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Riccardo Patrese", tim: "Williams", drzava: "Italija", sampionGodine: false },
      { pozicija: 4, ime: "Gerhard Berger", tim: "McLaren", drzava: "Austrija", sampionGodine: false },
      { pozicija: 5, ime: "Alain Prost", tim: "Ferrari", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1992,
    sampion: "Nigel Mansell",
    vozaci: [
      { pozicija: 1, ime: "Nigel Mansell", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Riccardo Patrese", tim: "Williams", drzava: "Italija", sampionGodine: false },
      { pozicija: 3, ime: "Michael Schumacher", tim: "Benetton", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 4, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Gerhard Berger", tim: "McLaren", drzava: "Austrija", sampionGodine: false }
    ]
  },
  {
    godina: 1993,
    sampion: "Alain Prost",
    vozaci: [
      { pozicija: 1, ime: "Alain Prost", tim: "Williams", drzava: "Francuska", sampionGodine: true },
      { pozicija: 2, ime: "Ayrton Senna", tim: "McLaren", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Damon Hill", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Michael Schumacher", tim: "Benetton", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 5, ime: "Riccardo Patrese", tim: "Benetton", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 1994,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Benetton", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Damon Hill", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Gerhard Berger", tim: "Ferrari", drzava: "Austrija", sampionGodine: false },
      { pozicija: 4, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: false },
      { pozicija: 5, ime: "Jean Alesi", tim: "Ferrari", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1995,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Benetton", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Damon Hill", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "David Coulthard", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Johnny Herbert", tim: "Benetton", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Jean Alesi", tim: "Ferrari", drzava: "Francuska", sampionGodine: false }
    ]
  },
  {
    godina: 1996,
    sampion: "Damon Hill",
    vozaci: [
      { pozicija: 1, ime: "Damon Hill", tim: "Williams", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Jacques Villeneuve", tim: "Williams", drzava: "Kanada", sampionGodine: false },
      { pozicija: 3, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 4, ime: "Jean Alesi", tim: "Benetton", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 1997,
    sampion: "Jacques Villeneuve",
    vozaci: [
      { pozicija: 1, ime: "Jacques Villeneuve", tim: "Williams", drzava: "Kanada", sampionGodine: true },
      { pozicija: 2, ime: "Heinz-Harald Frentzen", tim: "Williams", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Jean Alesi", tim: "Benetton", drzava: "Francuska", sampionGodine: false },
      { pozicija: 5, ime: "Gerhard Berger", tim: "Benetton", drzava: "Austrija", sampionGodine: false }
    ]
  },
  {
    godina: 1998,
    sampion: "Mika Häkkinen",
    vozaci: [
      { pozicija: 1, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: true },
      { pozicija: 2, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Eddie Irvine", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Jacques Villeneuve", tim: "Williams", drzava: "Kanada", sampionGodine: false }
    ]
  },
  {
    godina: 1999,
    sampion: "Mika Häkkinen",
    vozaci: [
      { pozicija: 1, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: true },
      { pozicija: 2, ime: "Eddie Irvine", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Heinz-Harald Frentzen", tim: "Jordan", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 4, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2000,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: false },
      { pozicija: 3, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Rubens Barrichello", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Ralf Schumacher", tim: "Williams", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2001,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Rubens Barrichello", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Ralf Schumacher", tim: "Williams", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 5, ime: "Mika Häkkinen", tim: "McLaren", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 2002,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Rubens Barrichello", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Juan Pablo Montoya", tim: "Williams", drzava: "Kolumbija", sampionGodine: false },
      { pozicija: 4, ime: "Ralf Schumacher", tim: "Williams", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 5, ime: "David Coulthard", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 2003,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Kimi Räikkönen", tim: "McLaren", drzava: "Finska", sampionGodine: false },
      { pozicija: 3, ime: "Juan Pablo Montoya", tim: "Williams", drzava: "Kolumbija", sampionGodine: false },
      { pozicija: 4, ime: "Rubens Barrichello", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Ralf Schumacher", tim: "Williams", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2004,
    sampion: "Michael Schumacher",
    vozaci: [
      { pozicija: 1, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Rubens Barrichello", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Jenson Button", tim: "BAR", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Fernando Alonso", tim: "Renault", drzava: "Španija", sampionGodine: false },
      { pozicija: 5, ime: "Juan Pablo Montoya", tim: "Williams", drzava: "Kolumbija", sampionGodine: false }
    ]
  },
  {
    godina: 2005,
    sampion: "Fernando Alonso",
    vozaci: [
      { pozicija: 1, ime: "Fernando Alonso", tim: "Renault", drzava: "Španija", sampionGodine: true },
      { pozicija: 2, ime: "Kimi Räikkönen", tim: "McLaren", drzava: "Finska", sampionGodine: false },
      { pozicija: 3, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 4, ime: "Juan Pablo Montoya", tim: "McLaren", drzava: "Kolumbija", sampionGodine: false },
      { pozicija: 5, ime: "Giancarlo Fisichella", tim: "Renault", drzava: "Italija", sampionGodine: false }
    ]
  },
  {
    godina: 2006,
    sampion: "Fernando Alonso",
    vozaci: [
      { pozicija: 1, ime: "Fernando Alonso", tim: "Renault", drzava: "Španija", sampionGodine: true },
      { pozicija: 2, ime: "Michael Schumacher", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Felipe Massa", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Giancarlo Fisichella", tim: "Renault", drzava: "Italija", sampionGodine: false },
      { pozicija: 5, ime: "Kimi Räikkönen", tim: "McLaren", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 2007,
    sampion: "Kimi Räikkönen",
    vozaci: [
      { pozicija: 1, ime: "Kimi Räikkönen", tim: "Ferrari", drzava: "Finska", sampionGodine: true },
      { pozicija: 2, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Fernando Alonso", tim: "McLaren", drzava: "Španija", sampionGodine: false },
      { pozicija: 4, ime: "Felipe Massa", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 5, ime: "Nick Heidfeld", tim: "BMW Sauber", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2008,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Felipe Massa", tim: "Ferrari", drzava: "Brazil", sampionGodine: false },
      { pozicija: 3, ime: "Kimi Räikkönen", tim: "Ferrari", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Robert Kubica", tim: "BMW Sauber", drzava: "Poljska", sampionGodine: false },
      { pozicija: 5, ime: "Fernando Alonso", tim: "Renault", drzava: "Španija", sampionGodine: false }
    ]
  },
  {
    godina: 2009,
    sampion: "Jenson Button",
    vozaci: [
      { pozicija: 1, ime: "Jenson Button", tim: "Brawn GP", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Rubens Barrichello", tim: "Brawn GP", drzava: "Brazil", sampionGodine: false },
      { pozicija: 4, ime: "Mark Webber", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 5, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 2010,
    sampion: "Sebastian Vettel",
    vozaci: [
      { pozicija: 1, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Fernando Alonso", tim: "Ferrari", drzava: "Španija", sampionGodine: false },
      { pozicija: 3, ime: "Mark Webber", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Jenson Button", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 2011,
    sampion: "Sebastian Vettel",
    vozaci: [
      { pozicija: 1, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Jenson Button", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Mark Webber", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Fernando Alonso", tim: "Ferrari", drzava: "Španija", sampionGodine: false },
      { pozicija: 5, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 2012,
    sampion: "Sebastian Vettel",
    vozaci: [
      { pozicija: 1, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Fernando Alonso", tim: "Ferrari", drzava: "Španija", sampionGodine: false },
      { pozicija: 3, ime: "Kimi Räikkönen", tim: "Lotus", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Lewis Hamilton", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Jenson Button", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  },
  {
    godina: 2013,
    sampion: "Sebastian Vettel",
    vozaci: [
      { pozicija: 1, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Fernando Alonso", tim: "Ferrari", drzava: "Španija", sampionGodine: false },
      { pozicija: 3, ime: "Mark Webber", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Kimi Räikkönen", tim: "Lotus", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 2014,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Nico Rosberg", tim: "Mercedes", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Daniel Ricciardo", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Valtteri Bottas", tim: "Williams", drzava: "Finska", sampionGodine: false },
      { pozicija: 5, ime: "Sebastian Vettel", tim: "Red Bull Racing", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2015,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Nico Rosberg", tim: "Mercedes", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Sebastian Vettel", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 4, ime: "Kimi Räikkönen", tim: "Ferrari", drzava: "Finska", sampionGodine: false },
      { pozicija: 5, ime: "Valtteri Bottas", tim: "Williams", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 2016,
    sampion: "Nico Rosberg",
    vozaci: [
      { pozicija: 1, ime: "Nico Rosberg", tim: "Mercedes", drzava: "Njemačka", sampionGodine: true },
      { pozicija: 2, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Daniel Ricciardo", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "Sebastian Vettel", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 5, ime: "Max Verstappen", tim: "Toro Rosso / Red Bull", drzava: "Nizozemska", sampionGodine: false }
    ]
  },
  {
    godina: 2017,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Sebastian Vettel", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Valtteri Bottas", tim: "Mercedes", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Kimi Räikkönen", tim: "Ferrari", drzava: "Finska", sampionGodine: false },
      { pozicija: 5, ime: "Daniel Ricciardo", tim: "Red Bull Racing", drzava: "Australija", sampionGodine: false }
    ]
  },
  {
    godina: 2018,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Sebastian Vettel", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false },
      { pozicija: 3, ime: "Kimi Räikkönen", tim: "Ferrari", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: false },
      { pozicija: 5, ime: "Valtteri Bottas", tim: "Mercedes", drzava: "Finska", sampionGodine: false }
    ]
  },
  {
    godina: 2019,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Valtteri Bottas", tim: "Mercedes", drzava: "Finska", sampionGodine: false },
      { pozicija: 3, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: false },
      { pozicija: 4, ime: "Charles Leclerc", tim: "Ferrari", drzava: "Monako", sampionGodine: false },
      { pozicija: 5, ime: "Sebastian Vettel", tim: "Ferrari", drzava: "Njemačka", sampionGodine: false }
    ]
  },
  {
    godina: 2020,
    sampion: "Lewis Hamilton",
    vozaci: [
      { pozicija: 1, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Valtteri Bottas", tim: "Mercedes", drzava: "Finska", sampionGodine: false },
      { pozicija: 3, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: false },
      { pozicija: 4, ime: "Sergio Pérez", tim: "Racing Point", drzava: "Meksiko", sampionGodine: false },
      { pozicija: 5, ime: "Daniel Ricciardo", tim: "Renault", drzava: "Australija", sampionGodine: false }
    ]
  },
  {
    godina: 2021,
    sampion: "Max Verstappen",
    vozaci: [
      { pozicija: 1, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: true },
      { pozicija: 2, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Valtteri Bottas", tim: "Mercedes", drzava: "Finska", sampionGodine: false },
      { pozicija: 4, ime: "Sergio Pérez", tim: "Red Bull Racing", drzava: "Meksiko", sampionGodine: false },
      { pozicija: 5, ime: "Carlos Sainz", tim: "Ferrari", drzava: "Španija", sampionGodine: false }
    ]
  },
  {
    godina: 2022,
    sampion: "Max Verstappen",
    vozaci: [
      { pozicija: 1, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: true },
      { pozicija: 2, ime: "Charles Leclerc", tim: "Ferrari", drzava: "Monako", sampionGodine: false },
      { pozicija: 3, ime: "Sergio Pérez", tim: "Red Bull Racing", drzava: "Meksiko", sampionGodine: false },
      { pozicija: 4, ime: "George Russell", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Carlos Sainz", tim: "Ferrari", drzava: "Španija", sampionGodine: false }
    ]
  },
  {
    godina: 2023,
    sampion: "Max Verstappen",
    vozaci: [
      { pozicija: 1, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: true },
      { pozicija: 2, ime: "Sergio Pérez", tim: "Red Bull Racing", drzava: "Meksiko", sampionGodine: false },
      { pozicija: 3, ime: "Lewis Hamilton", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Fernando Alonso", tim: "Aston Martin", drzava: "Španija", sampionGodine: false },
      { pozicija: 5, ime: "Charles Leclerc", tim: "Ferrari", drzava: "Monako", sampionGodine: false }
    ]
  },
  {
    godina: 2024,
    sampion: "Max Verstappen",
    vozaci: [
      { pozicija: 1, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: true },
      { pozicija: 2, ime: "Lando Norris", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 3, ime: "Charles Leclerc", tim: "Ferrari", drzava: "Monako", sampionGodine: false },
      { pozicija: 4, ime: "Oscar Piastri", tim: "McLaren", drzava: "Australija", sampionGodine: false },
      { pozicija: 5, ime: "Carlos Sainz", tim: "Ferrari", drzava: "Španija", sampionGodine: false }
    ]
  },
  {
    godina: 2025,
    sampion: "Lando Norris",
    vozaci: [
      { pozicija: 1, ime: "Lando Norris", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: true },
      { pozicija: 2, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: false },
      { pozicija: 3, ime: "Oscar Piastri", tim: "McLaren", drzava: "Australija", sampionGodine: false },
      { pozicija: 4, ime: "George Russell", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Charles Leclerc", tim: "Ferrari", drzava: "Monako", sampionGodine: false }
    ]
  },
  {
    godina: 2026,
    sampion: "Kimi Antonelli",
    vozaci: [
      { pozicija: 1, ime: "Kimi Antonelli", tim: "Mercedes", drzava: "Italija", sampionGodine: true },
      { pozicija: 2, ime: "Max Verstappen", tim: "Red Bull Racing", drzava: "Nizozemska", sampionGodine: false },
      { pozicija: 3, ime: "George Russell", tim: "Mercedes", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 4, ime: "Lando Norris", tim: "McLaren", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false },
      { pozicija: 5, ime: "Lewis Hamilton", tim: "Ferrari", drzava: "Ujedinjeno Kraljevstvo", sampionGodine: false }
    ]
  }
];

// Svih 36 svjetskih šampiona u historiji Formule 1 (1950–2026)
const F1_SAMPIONI = [
  {
    ime: "Michael Schumacher",
    titule: 7,
    godine: "1994, 1995, 2000–2004",
    prica: "Simbol modernog doba dominacije — spojio radnu etiku, razvoj bolida s Ferrarijem i vožnju na granici u svim uslovima."
  },
  {
    ime: "Lewis Hamilton",
    titule: 7,
    godine: "2008, 2014, 2015, 2017–2020",
    prica: "Izjednačio rekord po broju titula, oborio rekorde po broju pobjeda i pole pozicija i obilježio hibridnu eru."
  },
  {
    ime: "Juan Manuel Fangio",
    titule: 5,
    godine: "1951, 1954–1957",
    prica: "Dominirao prvom decenijom Formule 1 osvojivši pet titula s četiri različita konstruktora."
  },
  {
    ime: "Alain Prost",
    titule: 4,
    godine: "1985, 1986, 1989, 1993",
    prica: "Poznat kao 'Profesor' zbog taktičke smirenosti, čuvanja bolida i jednog od najvećih rivalstava u sportu protiv Senne."
  },
  {
    ime: "Sebastian Vettel",
    titule: 4,
    godine: "2010–2013",
    prica: "Najmlađi svjetski prvak svoje ere (2010) i predvodnik četverogodišnje dominacije Red Bull Racinga."
  },
  {
    ime: "Max Verstappen",
    titule: 4,
    godine: "2021–2024",
    prica: "Od najmlađeg debitanta do četverostrukog prvaka, poznat po beskompromisnom tempu i rekordnoj sezoni 2023."
  },
  {
    ime: "Jack Brabham",
    titule: 3,
    godine: "1959, 1960, 1966",
    prica: "Jedini vozač koji je osvojio titulu svjetskog prvaka u bolidu vlastite konstrukcije."
  },
  {
    ime: "Jackie Stewart",
    titule: 3,
    godine: "1969, 1971, 1973",
    prica: "'Leteći Škot' koji je uz tri titule predvodio borbu za sigurnost vozača i staza u Formuli 1."
  },
  {
    ime: "Niki Lauda",
    titule: 3,
    godine: "1975, 1977, 1984",
    prica: "Vratio se na stazu samo šest sedmica nakon teške nesreće na Nürburgringu 1976. i osvojio još dvije titule."
  },
  {
    ime: "Nelson Piquet",
    titule: 3,
    godine: "1981, 1983, 1987",
    prica: "Prvi šampion turbo-ere s Brabhamom i višestruki prvak poznat po tehničkom osjećaju za podešavanje bolida."
  },
  {
    ime: "Ayrton Senna",
    titule: 3,
    godine: "1988, 1990, 1991",
    prica: "Majstor kvalifikacija i kišnih trka čija je brzina i posvećenost postala mjerilo za generacije vozača."
  },
  {
    ime: "Alberto Ascari",
    titule: 2,
    godine: "1952, 1953",
    prica: "Prvi dvostruki svjetski šampion i prvi vozač koji je Ferrariju donio naslov prvaka."
  },
  {
    ime: "Graham Hill",
    titule: 2,
    godine: "1962, 1968",
    prica: "'Gospodin Monaco' i jedini osvajač Trostruke krune motosporta (F1 titula, Indy 500 i 24 sata Le Mansa)."
  },
  {
    ime: "Jim Clark",
    titule: 2,
    godine: "1963, 1965",
    prica: "Prirodni talenat koji je u Lotusu dominirao šezdesetima glatkim i izuzetno brzim stilom vožnje."
  },
  {
    ime: "Emerson Fittipaldi",
    titule: 2,
    godine: "1972, 1974",
    prica: "Prvi brazilski svjetski prvak koji je otvorio vrata velikoj generaciji južnoameričkih šampiona."
  },
  {
    ime: "Mika Häkkinen",
    titule: 2,
    godine: "1998, 1999",
    prica: "'Leteći Finac' i najveći rival Michaela Schumachera na prelazu milenija u McLarenu."
  },
  {
    ime: "Fernando Alonso",
    titule: 2,
    godine: "2005, 2006",
    prica: "Prekinuo petogodišnju dominaciju Ferrarija s Renaultom i ostao simbol dugovječnosti i trkačke inteligencije."
  },
  {
    ime: "Giuseppe Farina",
    titule: 1,
    godine: "1950",
    prica: "Pobjednik prve ikad trke svjetskog šampionata na Silverstoneu i prvi svjetski prvak Formule 1."
  },
  {
    ime: "Mike Hawthorn",
    titule: 1,
    godine: "1958",
    prica: "Prvi britanski svjetski prvak Formule 1, poznat po prepoznatljivoj leptir-mašni tokom trka."
  },
  {
    ime: "Phil Hill",
    titule: 1,
    godine: "1961",
    prica: "Prvi američki vozač koji je osvojio titulu svjetskog prvaka u Formuli 1."
  },
  {
    ime: "John Surtees",
    titule: 1,
    godine: "1964",
    prica: "Jedini čovjek u historiji koji je postao svjetski prvak i na motociklima i u Formuli 1."
  },
  {
    ime: "Denny Hulme",
    titule: 1,
    godine: "1967",
    prica: "Osvojio titulu za Brabham bez ijedne pole pozicije u sezoni zahvaljujući konstantnim podijumima."
  },
  {
    ime: "Jochen Rindt",
    titule: 1,
    godine: "1970",
    prica: "Jedini posthumno krunisani svjetski prvak u historiji Formule 1 nakon tragične nesreće u Monzi."
  },
  {
    ime: "James Hunt",
    titule: 1,
    godine: "1976",
    prica: "Osvojio titulu za jedan bod u legendarnoj kišnoj završnici na stazi Fuji protiv Nikija Laude."
  },
  {
    ime: "Mario Andretti",
    titule: 1,
    godine: "1978",
    prica: "Donio titulu revolucionarnom Lotusovom 'ground-effect' bolidu i ostao ikona svjetskog automobilizma."
  },
  {
    ime: "Jody Scheckter",
    titule: 1,
    godine: "1979",
    prica: "Posljednji Ferrarijev svjetski prvak prije 21-godišnjeg čekanja do ere Michaela Schumachera."
  },
  {
    ime: "Alan Jones",
    titule: 1,
    godine: "1980",
    prica: "Donio prvu vozačku titulu ekipi Williams i postavio temelje njihove dominacije u osamdesetima."
  },
  {
    ime: "Keke Rosberg",
    titule: 1,
    godine: "1982",
    prica: "Osvojio šampionat u jednoj od najnepredvidivijih sezona u historiji sa samo jednom pobjedom."
  },
  {
    ime: "Nigel Mansell",
    titule: 1,
    godine: "1992",
    prica: "'Il Leone' — miljenik publike koji je dominantno osvojio titulu s aktivnim ovjesom u Williamsu."
  },
  {
    ime: "Damon Hill",
    titule: 1,
    godine: "1996",
    prica: "Prvi sin svjetskog prvaka (Grahama Hilla) koji je i sam postao svjetski šampion Formule 1."
  },
  {
    ime: "Jacques Villeneuve",
    titule: 1,
    godine: "1997",
    prica: "Već u svojoj drugoj F1 sezoni osvojio titulu za Williams u dramatičnom finalu u Jerezu."
  },
  {
    ime: "Kimi Räikkönen",
    titule: 1,
    godine: "2007",
    prica: "'Iceman' — preokrenuo zaostatak u posljednje dvije trke i osvojio titulu za Ferrari s jednim bodom prednosti."
  },
  {
    ime: "Jenson Button",
    titule: 1,
    godine: "2009",
    prica: "Osvojio bajkovitu titulu s ekipom Brawn GP koja je nastala tik pred početak sezone."
  },
  {
    ime: "Nico Rosberg",
    titule: 1,
    godine: "2016",
    prica: "Pobijedio timskog kolegu Lewisa Hamiltona u iscrpljujućem duelu i povukao se kao aktuelni prvak."
  },
  {
    ime: "Lando Norris",
    titule: 1,
    godine: "2025",
    prica: "Vratio vozačku titulu u McLaren prvi put nakon 2008. godine u tijesnoj završnici ispred Maxa Verstappena."
  },
  {
    ime: "Kimi Antonelli",
    titule: 1,
    godine: "2026",
    prica: "Postao najmlađi svjetski šampion Formule 1 u historiji osvojivši titulu s Mercedesom u sezoni 2026."
  }
];

function getSezone() {
  return F1_SEZONE;
}

function getSampioni() {
  return F1_SAMPIONI;
}
