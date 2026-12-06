# GitThick revisions

To go back, copy the files from `revisions/rev-N/` over the files in the repo root and push.

## 0.10.1
- Rest timer no longer lowers music volume (the inaudible background sound is now opt-in via Settings > Keep timer alive with screen off)

## 0.10
- Muscle model now uses your realistic anatomy images (front and back), shown in gray with the worked muscles in red; new setting to switch the model to natural colors
- New `img/` folder with the two model images (must be uploaded with the other files)

## 0.9  (follows Rev 6; folder: revisions/v0.9)
- New gray écorché-style muscle model (front/back toggle, muscle fibres, tendons, red heat-map glow)
- Fixed the default rest timer setting glitching and refusing to change
- Each exercise remembers its last rest time, weight, reps and number of sets; new sets copy the previous set
- Exercise notes are saved on their own and show up in your next workout
- Removed the dotted underline on exercise names (still tappable); added a Finish Workout button at the bottom
- Happier rest-over chime

## Rev 6
- 120+ more leg exercises: kickbacks, cable pull-throughs, seated and standing leg extensions, more calf raises, lunges, squat variations, hamstring curls and deadlift variations
- New Abductors muscle group (hip abduction out and in) with its own spot on the muscle diagram

## Rev 5
- Added belt squat exercises to the library

## Rev 4
- New muscle model: shaded grayscale body with a red heat-map glow on the worked muscles, larger glutes and hips

## Rev 3
- Automatic backup of all data to a JSON file in a GitHub repo (token-based; see SETUP.md), with Back up now and Restore
- Service worker no longer caches GitHub/Firebase API responses

## Rev 2
- Records: heaviest weight and most reps at that weight, per exercise, with live PR trophies during a workout
- Workout highlights screen: total weight, PRs, summary, fun weight comparison, shareable image
- Accounts, cross-device sync and following (optional; needs Firebase, see SETUP.md) plus file backup/restore
- Rest timer is now per exercise (remembered), with a real alarm sound instead of a notification
- Notes on each exercise (pre-filled from your last note)
- Reorder exercises in workouts and routines
- Revision number shown in Settings

## Rev 1
- Everything up to the redesign: GitThick branding, 250+ exercise library, muscle diagram and demo links, per-exercise history graphs and calendar, multi-select filters, dark UI, preset templates removed
- (Earlier intermediate versions were not saved.)
