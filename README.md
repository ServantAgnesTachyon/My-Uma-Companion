# My Uma Companion

A free companion for Umamusume: Pretty Derby (Global) on Windows and Android. It reminds you when a run ends, keeps your records, and helps with cards, decks, parents, skills and carats.
It never touches the game: it doesn't click, play or change anything for you.

**This is an unofficial fan project. It isn't made, endorsed or supported by Cygames.** Umamusume: Pretty Derby, its characters and its pictures belong to Cygames, Inc. Banner dates, trainer profiles and pictures come from [uma.moe](https://uma.moe), which is a separate fan site.

## Getting it

- **PC (Windows 10 or 11):** download `My Uma Companion.exe` and open it. There's nothing to install and no account. Windows may say it doesn't know the program, because it isn't signed by a registered company: choose More info, then Run anyway.
- **Android 8 or newer:** download `My Uma Companion.apk` and open it on the phone, or get it from the Phone tab of the PC program. Android asks you to allow installing it, because it isn't from the Play Store. There's no iPhone version.

Your records stay on your own devices. The PC and phone sync straight to each other over your Wi-Fi, encrypted.

On the PC, closing the window during a run keeps it timing by the clock in the corner. Click the horseshoe there to open or quit.

## The tabs

| Tab | What it's for |
|---|---|
| Timer | Start a run and get reminded. TP, today's fans, a daily checklist and the next banners |
| History | Every run. Click a date, Uma, deck, fan count or note to change it |
| Fans | Daily and monthly fans, where the month is heading, and what more runs would earn. It can also follow your fans and your club's by itself |
| Umas | Every outfit with its picture, aptitudes, growth, starting stats, skills and next banners. Mark the ones you have |
| Cards | Every support card at any uncap. Mark yours, search, and compare side by side |
| Decks | Build decks with each card at its own uncap |
| Skills | Search every skill by name or effect, sort them by type, and see how strong each looks and which cards and Umas give it |
| Skill builder | Pick a run or an Uma, type her skill points and stats, and see what she can buy and the best set for her points. On the phone it's called Builder |
| Compatibility | Pick the Uma you want to build and see the best parents and grandparents for her, and whose Uma each parent is |
| Trainers | Your profile and your friends': the Uma they show, everyone they've trained if they share that, and their support card |
| Planner | Your carats over time, and what you can afford on each banner |
| Events | Banners, story events and Champions Meetings, with reminders |
| Phone | Pair your phone, and sync files |

## How strong a skill is

S, A, B and C are the program's own estimate, not a published tier list. It works out from the game's numbers how far a skill moves an Uma ahead, or how much Stamina it's worth, and how likely it is to come off.
Of the skills you can buy, S is the strongest 8%, A the next 17% and B the 30% after that. Unique and evolved skills are marked on the same scale.
It can't know your race, your stats or your rivals, so use it to narrow the list down.

## Building an Uma's skills

1. Open Skill builder and start from a run, or pick an Uma yourself. A run brings its Uma and deck with it.
2. Type her skill points and stats, and choose the race. Add her parents under Her parents, by hand or from a saved trainer.
3. Press Suggest the best set. It tries every mix that fits her points and keeps the one worth the most, for winning races or for a high rating.

The list has her own skills, the ones her deck's cards can hint, and the ones her parents' sparks can give. Hints depend on luck, so take out any she didn't get and set the hint level the game shows.
Gold skills from a card's own events aren't in the game's file, so add those by name with Add another skill.
The race advice is an estimate from the running formulas players have worked out. Prices can be a point or two off the game's.

## Text size and your own runners

Text size is in Customise on the PC (or Ctrl and +, -, 0), and under the two round arrows on the phone. The phone's colours, background picture, timer style, runners, backups and Excel export are there too. A paired phone uses your PC's background picture until you choose one on the phone.
Customise > Timer > What runs round it takes your own pictures too, on the PC. They're copied in with your records, so the originals can move.

## Your phone

1. On the PC, open Phone and press Get the phone app. Copy `My Uma Companion.apk` to the phone and open it there. Android asks you to allow installing it, because it isn't from the Play Store.
2. In the app, press the two round arrows at the top right. It shows a code.
3. On the PC, open Phone and type the code. You only do this once.

After that they find each other whenever both are open on the same Wi-Fi, and changes go both ways within a few seconds.
If you change the same thing on both, the newest change wins. Each makes a backup before it takes changes in.

If the PC can't find the phone, type the address shown under the code too. Windows may ask once whether My Uma Companion can use the network: allow it on private networks.
If reminders come late on the phone, turn off battery saving for the app.

## Looking up a trainer

Saving a trainer ID needs nothing. Look up fills in the rest from uma.moe, which wants a free key of your own:
sign in at uma.moe, make an API key in your account, and paste it under Trainers > Your uma.moe key. It stays on that device and only goes to uma.moe.

If a trainer shares their trained Umas, Look up brings those in too. See trained Umas lists them, and Compatibility and Skill builder can use them as parents.
Add several at once takes a list of trainer IDs. uma.moe doesn't share who you follow, so copy those IDs from their profiles in the game. Your club's members can be added with one button.

## Counting fans by itself

If uma.moe follows your club, Fans > Track your fans automatically shows your fans and every member's, the club's rank letter, and how far the next one is.
It needs your trainer ID and the same free key, and it's off until you turn it on. It asks once an hour while the program is open.
It can fill in runs you left blank by sharing out what uma.moe counted that day. uma.moe only knows totals, so the timer is still what records each run, its Uma and deck, and your TP.

## The reminder

On the PC it's a big card over everything, with a sound and a glow round the screen. It stays until you answer it and never takes the mouse or keyboard.
Timer > Reminders has its size, place, sound, volume and a button that shows you one.
A game in exclusive fullscreen can cover it. Use borderless or windowed if that happens; the sound plays either way.

## Updates and the internet

Every time it starts, and once a day while it stays open, it gets newer banners, events and pictures from uma.moe. Check for updates does it at once, and the light next to it says how it went. Offline, it carries on with what it has.
Cards and skills are read from your installed game each time the PC program starts. The phone gets those from the PC.
Look up asks uma.moe for a trainer when you press it. If you turn on tracking in Fans, it sends your trainer ID to uma.moe once an hour. None of your records are sent anywhere.
The PC and phone talk straight to each other over your Wi-Fi, encrypted.
The program itself doesn't update: a new version means a new My Uma Companion.exe, and your records stay.

## Your files

My Uma Companion.exe is the whole program, and you can keep it anywhere. Your records are in `Saved Games\Uma Reminder` in your user folder, which kept the app's old name. History > Show my files opens it.

- `uma_data.json`: all your records. Keep this one safe.
- `backups`: daily copies, and one from before changes came in from the phone. History > Restore a backup brings one back.
- `uma_background.jpg`: your own background picture.
- `saved`: newer banner dates and pictures, your club from uma.moe, the pairing, your uma.moe key (both locked to your Windows account) and the window's position.

## Keys

1 to 9 open the tabs. S start a run, C customise, M mini timer, / search, Ctrl+Z undo.
