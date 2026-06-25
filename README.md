# SemiHITT

SemiHITT is a simple mobile-friendly workout app for truck drivers. It helps drivers pick a quick workout during a safe parked break, follow simple exercise instructions, run a timer, and track a basic progress streak.

This first version is a beginner-friendly MVP. It uses only three files:

- `index.html` for the page structure
- `styles.css` for the black, white, and red mobile-first design
- `app.js` for the workout choices, timer, instructions, and streak tracker

## What is included

- Home screen with the SemiHITT intro
- 5, 10, and 20 minute workout options
- Workout timer with start, pause, and restart controls
- Simple exercise instructions for each workout
- Progress streak tracker saved in your browser
- Clean fitness-style design using black, white, and red
- Mobile-first layout that also works on larger screens

## How to run it locally

You do not need to install anything complicated.

### Option 1: Open the file directly

1. Open this folder on your computer.
2. Double-click `index.html`.
3. The app will open in your web browser.

### Option 2: Run a small local server

If you have Python installed, run this command in the project folder:

```bash
python3 -m http.server 8000
```

Then open this address in your browser:

```text
http://localhost:8000
```

To stop the server, press `Ctrl + C` in the terminal.

## Beginner explanation

Think of the app as three simple parts:

1. `index.html` is the skeleton. It creates the buttons, timer area, instructions area, and streak card.
2. `styles.css` is the outfit. It makes the app look like a fitness app and keeps it easy to use on a phone.
3. `app.js` is the brain. It chooses workouts, counts down the timer, updates instructions, and saves your streak in the browser.

The streak is stored with `localStorage`, which means your browser remembers it on the same device unless you reset it or clear browser data.

## Safety note

Only use SemiHITT when parked safely and when you have enough space around your truck. Stop if you feel pain, dizziness, or unsafe.
