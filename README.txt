My Diet V13 — standard plan update
- Primary plan from the user's supplied nutrition sheet.
- Breakfast: 2 eggs, 3 tablespoons fava beans, 2 brown toasts, 1 tablespoon olive oil, 1 banana, 5 almonds.
- Lunch: 6 tablespoons basmati rice, 200 g chicken OR fish, sauteed vegetables, 1 tablespoon olive oil.
- Third meal: 180 g tuna OR 180 g Greek yogurt, 1 apple, 7 almonds.
- One selection per slot; actual quantity can be edited in the displayed natural unit.
- Meal water checkboxes are synchronized with the daily water tracker.
- GI is labeled approximate where a value is available. Satiety is not given a fabricated score because there is no single reliable universal food satiety index.
- Unknown nutrition values remain marked unavailable where exact preparation/brand/portion data was not supplied.
- Existing localStorage key mydiet-v1 and previous logs are preserved.
Before updating, export a JSON backup in Settings. Replace the files on GitHub Pages with these files, keeping their names. Do not clear browser storage.

V13 update: Standard lunch basmati rice portion is 150 g cooked rice (replacing 6 tablespoons). Nutrition is an approximate cooked-rice estimate and varies by preparation.

V14: redesigned meal plan as a single vertical mobile-first column, with clearer primary/alternative choices, quantity input, and compact nutrition cards.

V16 fixes: restores all alternatives from the original Fakhry Darwish SUBS table for each matching meal group; exercise selection is now a visible checkbox list (not a dropdown) and updates on Push/Pull/Legs changes. Sets retain completion checkboxes with reps and weight.

V17: exercise picker returned to a compact dropdown to save screen space. Push/Pull/Legs dynamically refresh the exercise list. Per-set completion checkboxes, reps and weights remain unchanged. Full meal alternatives from V16 are retained.

V18 update: Meal food choices and alternatives now use a compact collapsed dropdown. The selected item is shown until the user opens the list; selecting an option closes it and refreshes the quantity and nutrition display. Workout exercise dropdown and per-set completion checkboxes are retained.
