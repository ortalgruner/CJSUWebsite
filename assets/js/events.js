/*
 * CJSU events — edit this one list to update the Home and Events pages.
 *
 * Events are sorted automatically. Anything dated today or later shows as
 * "Upcoming"; the soonest upcoming event is featured on the home page.
 * Past events move to the archive on their own — no more stale "Next Event".
 *
 * Fields:
 *   date      "YYYY-MM-DD" (required)
 *   time      free text, e.g. "1:00 PM"           (optional)
 *   title     event name                           (required)
 *   location  venue / address                      (optional)
 *   summary   one or two sentences                 (optional)
 *   link      registration / info URL              (optional)
 *   linkText  button label, default "Register"     (optional)
 */
window.CJSU_EVENTS = [
  {
    date: "2025-02-23",
    time: "1:00 PM",
    title: "Community Vigil for the Bibas Family",
    location: "Chabad Calgary Campus",
    summary:
      "An outdoor vigil to honour the Bibas family and all whose lives have been lost since October 7, 2023."
  },
  {
    date: "2024-07-28",
    time: "1:00 PM",
    title: "Walk with Israel Calgary",
    location: "Beth Tzedec Congregation, 1325 Glenmore Trail SW",
    summary:
      "A community solidarity walk organized with Beth Tzedec Congregation, Calgary Jewish Federation and JNF, endorsed by a broad coalition of local organizations."
  },
  {
    date: "2024-02-07",
    title: "An Evening with Bassem Eid",
    location: "Calgary",
    summary:
      "Palestinian human rights activist Bassem Eid spoke to an audience of about 600, co-hosted with community partners."
  }
];
