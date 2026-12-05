/** Påhittad övningsdatabas. Inga riktiga föreningar, personer eller belopp. */
export const SEED_SQL = `
CREATE TABLE forening (
  id INTEGER PRIMARY KEY,
  namn TEXT NOT NULL,
  ort TEXT NOT NULL,
  byggar INTEGER NOT NULL
);

CREATE TABLE lagenhet (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  nummer TEXT NOT NULL,
  yta_kvm INTEGER NOT NULL
);

CREATE TABLE medlem (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  lagenhet_id INTEGER NOT NULL,
  namn TEXT NOT NULL,
  inflytt INTEGER NOT NULL
);

CREATE TABLE avgift (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  ar INTEGER NOT NULL,
  manad INTEGER NOT NULL,
  belopp INTEGER NOT NULL,
  status TEXT NOT NULL
);

CREATE TABLE faktura (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  leverantor TEXT NOT NULL,
  beskrivning TEXT NOT NULL,
  datum TEXT NOT NULL,
  belopp INTEGER NOT NULL,
  moms_procent INTEGER NOT NULL,
  status TEXT NOT NULL
);

INSERT INTO forening (id, namn, ort, byggar) VALUES
  (1, 'Brf Exempellunden', 'Exempelstad', 1978),
  (2, 'Brf Demogården', 'Testköping', 2004),
  (3, 'Brf Fiktivhöjden', 'Sagby', 1962),
  (4, 'Brf Provhamnen', 'Exempelstad', 2016);

INSERT INTO lagenhet (id, forening_id, nummer, yta_kvm) VALUES
  (101, 1, '101', 62),
  (102, 1, '102', 78),
  (103, 1, '103', 45),
  (104, 1, '104', 91),
  (201, 2, '201', 54),
  (202, 2, '202', 67),
  (203, 2, '203', 33),
  (301, 3, '301', 70),
  (302, 3, '302', 70),
  (303, 3, '303', 48),
  (304, 3, '304', 88),
  (401, 4, '401', 58),
  (402, 4, '402', 76),
  (403, 4, '403', 40);

INSERT INTO medlem (id, forening_id, lagenhet_id, namn, inflytt) VALUES
  (1, 1, 101, 'Nora Exempel', 2014),
  (2, 1, 102, 'Amir Demoström', 2019),
  (3, 1, 103, 'Samira Fiktiv', 2023),
  (4, 1, 104, 'Love Provberg', 2008),
  (5, 2, 201, 'Kim Testlund', 2016),
  (6, 2, 202, 'Eira Sagby', 2021),
  (7, 2, 203, 'Milo Övning', 2025),
  (8, 3, 301, 'Freja Påhitt', 2011),
  (9, 3, 302, 'Noa Fiktivson', 2018),
  (10, 3, 303, 'Tuva Exemplar', 2004),
  (11, 3, 304, 'Ellis Demoby', 2022),
  (12, 4, 401, 'Robin Sagberg', 2017),
  (13, 4, 402, 'Siri Provkvist', 2020);

INSERT INTO avgift (id, forening_id, ar, manad, belopp, status) VALUES
  (1, 1, 2026, 1, 48000, 'betald'),
  (2, 1, 2026, 2, 48000, 'betald'),
  (3, 1, 2026, 3, 48000, 'obetald'),
  (4, 1, 2026, 4, 48500, 'obetald'),
  (5, 2, 2026, 1, 22000, 'betald'),
  (6, 2, 2026, 2, 22000, 'betald'),
  (7, 2, 2026, 3, 22000, 'betald'),
  (8, 2, 2026, 4, 22000, 'obetald'),
  (9, 3, 2026, 1, 61000, 'betald'),
  (10, 3, 2026, 2, 61000, 'obetald'),
  (11, 3, 2026, 3, 61000, 'obetald'),
  (12, 3, 2026, 4, 61000, 'obetald'),
  (13, 4, 2026, 1, 31000, 'betald'),
  (14, 4, 2026, 2, 31000, 'betald'),
  (15, 4, 2026, 3, 31500, 'betald'),
  (16, 4, 2026, 4, 31500, 'betald');

INSERT INTO faktura (id, forening_id, leverantor, beskrivning, datum, belopp, moms_procent, status) VALUES
  (1, 1, 'Exempel El AB', 'El mars', '2026-03-05', 12500, 25, 'obetald'),
  (2, 1, 'Teststäd AB', 'Städning februari', '2026-02-28', 8000, 25, 'betald'),
  (3, 1, 'Demoförsäkring', 'Tilläggsförsäkring', '2026-02-10', 2400, 0, 'betald'),
  (4, 1, 'Provfiber AB', 'Bredband mars', '2026-03-01', 2800, 25, 'betald'),
  (5, 1, 'Fiktiv VVS', 'Kranbyte', '2026-04-02', 4500, 25, 'obetald'),
  (6, 1, 'Sagby Hisservice', 'Hissbesök', '2026-04-11', 9000, 25, 'obetald'),
  (7, 2, 'Demoförsäkring', 'Fastighetsförsäkring', '2026-01-15', 18000, 0, 'betald'),
  (8, 2, 'Exempel El AB', 'El januari', '2026-01-31', 6400, 25, 'betald'),
  (9, 2, 'Sagby Hisservice', 'Besiktning', '2026-03-18', 5500, 25, 'obetald'),
  (10, 2, 'Teststäd AB', 'Städning april', '2026-04-04', 3000, 25, 'betald'),
  (11, 3, 'Teststäd AB', 'Städning januari', '2026-01-20', 5000, 25, 'betald'),
  (12, 3, 'Fiktiv VVS', 'Stamspolning', '2026-02-02', 24000, 25, 'obetald'),
  (13, 3, 'Sagby Hisservice', 'Hissjour', '2026-03-12', 9600, 25, 'obetald'),
  (14, 3, 'Provfiber AB', 'Bredband april', '2026-04-01', 4200, 25, 'obetald'),
  (15, 3, 'Exempel El AB', 'El april', '2026-04-06', 15000, 25, 'obetald'),
  (16, 4, 'Provfiber AB', 'Bredband januari', '2026-01-20', 3600, 25, 'betald'),
  (17, 4, 'Teststäd AB', 'Städning mars', '2026-03-30', 7000, 25, 'betald'),
  (18, 4, 'Fiktiv VVS', 'Radiator', '2026-04-08', 11200, 25, 'obetald');

CREATE TABLE manad (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  ar INTEGER NOT NULL,
  manad INTEGER NOT NULL,
  intakt INTEGER NOT NULL,
  kostnad INTEGER NOT NULL
);

CREATE TABLE projekt (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  namn TEXT NOT NULL,
  budget INTEGER NOT NULL,
  utfall INTEGER,
  status TEXT NOT NULL
);

CREATE TABLE avstamning (
  id INTEGER PRIMARY KEY,
  forening_id INTEGER NOT NULL,
  kalla TEXT NOT NULL,
  belopp INTEGER,
  status TEXT NOT NULL
);

INSERT INTO manad (id, forening_id, ar, manad, intakt, kostnad) VALUES
  (1, 1, 2026, 1, 48000, 41000),
  (2, 1, 2026, 2, 48000, 39000),
  (3, 1, 2026, 3, 48000, 52000),
  (4, 1, 2026, 4, 48500, 44000),
  (5, 2, 2026, 1, 22000, 18000),
  (6, 2, 2026, 2, 22000, 17500),
  (7, 2, 2026, 3, 22000, 19000),
  (8, 2, 2026, 4, 22000, 21000),
  (9, 3, 2026, 1, 61000, 54000),
  (10, 3, 2026, 2, 61000, 58000),
  (11, 3, 2026, 3, 61000, 70000),
  (12, 3, 2026, 4, 61000, 49000),
  (13, 4, 2026, 1, 31000, 25000),
  (14, 4, 2026, 2, 31000, 26000),
  (15, 4, 2026, 3, 31500, 24000),
  (16, 4, 2026, 4, 31500, 27000);

INSERT INTO projekt (id, forening_id, namn, budget, utfall, status) VALUES
  (1, 1, 'Takfönster', 80000, 76000, 'klart'),
  (2, 1, 'Tvättstuga', 45000, NULL, 'paus'),
  (3, 2, 'Cykelrum', 12000, 12000, 'klart'),
  (4, 3, 'Fasadprov', 200000, 15000, 'pagaende'),
  (5, 4, 'Portkod', 9000, NULL, 'ejstart'),
  (6, 3, 'Fasadprov', 0, NULL, 'dubblett');

INSERT INTO avstamning (id, forening_id, kalla, belopp, status) VALUES
  (1, 1, 'bank', 120000, 'ok'),
  (2, 1, 'reskontra', 120000, 'ok'),
  (3, 2, 'bank', NULL, 'saknas'),
  (4, 2, 'reskontra', 40000, 'ok'),
  (5, 3, 'bank', 90000, 'ok'),
  (6, 3, 'reskontra', 88000, 'diff'),
  (7, 4, 'bank', 50000, 'ok'),
  (8, 4, 'bank', 50000, 'dubblett');
`;

export const TABLES: { name: string; columns: string; about: string }[] = [
  {
    name: "forening",
    columns: "id, namn, ort, byggar",
    about: "Fyra påhittade bostadsrättsföreningar.",
  },
  {
    name: "lagenhet",
    columns: "id, forening_id, nummer, yta_kvm",
    about: "Lägenheter. Nummer 403 har ingen medlem.",
  },
  {
    name: "medlem",
    columns: "id, forening_id, lagenhet_id, namn, inflytt",
    about: "Påhittade medlemmar, en per bebodd lägenhet.",
  },
  {
    name: "avgift",
    columns: "id, forening_id, ar, manad, belopp, status",
    about: "Månadens avgiftsuttag 2026, januari till april. Status är betald eller obetald.",
  },
  {
    name: "faktura",
    columns: "id, forening_id, leverantor, beskrivning, datum, belopp, moms_procent, status",
    about: "Leverantörsfakturor i hela kronor. moms_procent är 25 eller 0.",
  },
  {
    name: "manad",
    columns: "id, forening_id, ar, manad, intakt, kostnad",
    about: "Fyra månader 2026 per förening. Intäkt och kostnad i hela kronor, för fönsterfunktioner och CTE.",
  },
  {
    name: "projekt",
    columns: "id, forening_id, namn, budget, utfall, status",
    about: "Påhittade projekt. utfall kan vara NULL, alltså ännu inget utfall. Ett namn är dubblerat med flit.",
  },
  {
    name: "avstamning",
    columns: "id, forening_id, kalla, belopp, status",
    about: "Påhittade avstämningsrader. Ett belopp saknas och en bankrad är dubblerad.",
  },
];
