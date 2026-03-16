# constants.py

RANKS = [
    ("Street Child", 0),
    ("Slum Muscle", 500),
    ("Party Volunteer", 5000),
    ("Local Leader", 20000),
    ("Ward Councilor", 50000),
    ("MP (Member of Parliament)", 150000),
    ("Minister", 500000),
    ("Prime Minister", 1000000)
]

UPGRADES = {
    "Toll Collector": {"base_cost": 500, "income": 2, "type": "money"},
    "Snatch Gang": {"base_cost": 1500, "income": 5, "type": "money"},
    "Drug Dealer Network": {"base_cost": 5000, "income": 12, "type": "money"},
    "Tender Fixer": {"base_cost": 15000, "income": 40, "type": "money"},
    "Hitman Squad": {"base_cost": 25000, "income": 0, "power": 5, "fear": 10, "type": "event"},
    "Media Control": {"base_cost": 50000, "income": 0, "multiplier": 1.2, "type": "boost"},
    "Election Rigging": {"base_cost": 100000, "income": 0, "rank_skip": 1, "type": "special"},
}
