[简体中文](README.md) · **English**

# Survial Diary — Browser Survival Game MVP

A browser survival game MVP rebuilt from the core gameplay loop of the mobile game *Survial Diary* (《蛮荒日记》). Manage survival attributes, gather resources, craft tools and travel between locations. Built with vanilla HTML, CSS and JavaScript — zero build steps, zero frameworks.

![license](https://img.shields.io/badge/license-MIT-green)
![stack](https://img.shields.io/badge/stack-vanilla%20JS-orange)

## Purpose

This is a from-scratch game MVP architecture exercise: abstracting a survival game loop into a finite-state machine and a modular data model, then building the UI and interactions on native browser APIs.

## Architecture

| Module | Responsibility |
|---|---|
| `js/constants.js` | Global constants and balance tuning parameters |
| `js/items.js` / `places.js` / `recipes.js` | Static data layer for items, locations and crafting recipes |
| `js/gameLogic.js` | Core state machine: stat decay, gathering resolution, crafting validation |
| `js/saveManager.js` | `localStorage` save/load persistence |
| `pages/*.html` | Home / map / crafting / inventory views |
| `index.html` | Entry page |

## Gameplay

- **6 survival stats**: health, stamina, hunger, thirst, morale, body temperature
- **3 locations**: home camp (rest), forest (woodcutting and berry gathering), river (fishing and water)
- **5 recipes**: campfire, stone axe, fishing rod, grilled fish, stone pickaxe — forming a basic gather → craft → survive loop

## Running Locally

```bash
# Option 1: open index.html directly in a modern browser
# Option 2: serve with a local static HTTP server
python -m http.server 8080
# Then visit http://localhost:8080
```

It is a pure static site and can also be deployed to GitHub Pages, Vercel, Netlify or similar static hosts.

## Copyright & License

The code and state-machine implementation were written by EZnoEasy. The original game *Survial Diary* (《蛮荒日记》) title, gameplay concept and original assets belong to their respective copyright holders. This project is a non-commercial study exercise; the MIT license applies to the original source code written for this repository.
