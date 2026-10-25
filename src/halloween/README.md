# Halloween theme

Everything specific to the October/Halloween presentation lives in this folder.

## Temporarily turn it off

Set `HALLOWEEN_THEME_ENABLED` to `false` in `config.js`. The regular catalog will
return immediately. Even while enabled, the theme only appears during October.

## Remove it permanently

1. Delete the `src/halloween` folder.
2. Remove the `./halloween` import from `src/App.js`.
3. Replace the Halloween-aware icon expressions in `src/App.js` with their
   existing regular emoji fallback, then remove the Halloween decoration slots.

No Halloween CSS or artwork is stored in `App.css`.
