# upgrades.py

from constants import UPGRADES

class UpgradeManager:
    def __init__(self, player_state):
        self.player_state = player_state

    def get_upgrade_cost(self, name):
        base = UPGRADES[name]["base_cost"]
        count = self.player_state.upgrades.get(name, 0)
        return round(base * (1.15 ** count))

    def purchase(self, name):
        cost = self.get_upgrade_cost(name)
        if self.player_state.taka >= cost:
            self.player_state.taka -= cost
            self.player_state.upgrades[name] = self.player_state.upgrades.get(name, 0) + 1
            return True
        return False

    def get_income_per_second(self):
        total = 0
        for name, data in UPGRADES.items():
            if data["type"] == "money":
                count = self.player_state.upgrades.get(name, 0)
                total += data["income"] * count
        return total
