# game_loop.py

import time
from state import PlayerState
from upgrades import UpgradeManager
from events import EventManager

class Game:
    def __init__(self):
        self.state = PlayerState()
        self.upgrades = UpgradeManager(self.state)
        self.events = EventManager(self.state)
        self.running = True
        self.tick_interval = 1  # 1 second

    def tick(self):
        # 1. Passive income
        income = self.upgrades.get_income_per_second()
        self.state.taka += income

        # 2. Random events
        event_msg = self.events.maybe_trigger_event()
        if event_msg:
            print("[EVENT]", event_msg)

        # 3. Rank check
        self.state.check_rank_progression()

        # 4. Output log (for dev only)
        print(f"৳{int(self.state.taka)} | Rank: {self.state.rank} | Power: {self.state.power}")

    def run(self):
        while self.running:
            self.tick()
            time.sleep(self.tick_interval)
