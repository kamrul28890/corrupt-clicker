# state.py

class PlayerState:
    def __init__(self):
        self.taka = 0
        self.power = 0
        self.fear = 0
        self.upgrades = {}
        self.rank = "Street Child"

    def apply_income(self, delta_time):
        for name, count in self.upgrades.items():
            from constants import UPGRADES
            upgrade = UPGRADES.get(name, {})
            if upgrade.get("type") == "money":
                income = upgrade["income"] * count * delta_time
                self.taka += income

    def check_rank_progression(self):
        from constants import RANKS
        for title, required in reversed(RANKS):
            if self.taka >= required:
                self.rank = title
                break

    def purchase_upgrade(self, name):
        from constants import UPGRADES
        if name not in UPGRADES:
            return False
        upgrade = UPGRADES[name]
        cost = upgrade["base_cost"] * (1.15 ** self.upgrades.get(name, 0))
        if self.taka >= cost:
            self.taka -= cost
            self.upgrades[name] = self.upgrades.get(name, 0) + 1
            return True
        return False
