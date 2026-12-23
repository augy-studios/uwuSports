// What is liquid glass here: the top bar and the windows. Fixture, standings
// and message cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [".topbar", ".modal"],
});
