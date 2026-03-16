# events.py

import random

class EventManager:
    def __init__(self, player_state):
        self.player_state = player_state

    def maybe_trigger_event(self):
        chance = random.randint(1, 100)

        if chance <= 5:  # 5% chance per tick
            return self.police_brutality()

        if chance == 42:  # rare humorous event
            return self.cow_blockade()

        return None

    def police_brutality(self):
        loss = min(1000, self.player_state.taka)
        self.player_state.taka -= loss
        self.player_state.power = max(0, self.player_state.power - 3)
        return "Police beat you up for not paying bribes. Lost ৳{}, -3 power.".format(loss)

    def cow_blockade(self):
        return "A random cow sat in front of your office. Productivity stalled. Nothing earned this tick."
