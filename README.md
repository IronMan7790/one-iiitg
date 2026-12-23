# OneIIITG: student portal for IIIT Guwahati (demo)

A student-built demo that puts the everyday things an IIIT Guwahati student needs in one place: classes, attendance, past papers, mess menu, lost & found, cab sharing and more.

> **This is not an official IIIT Guwahati website.** Timetables, papers, people, posts and campus phone numbers are made up. Everything you add is saved only in your own browser, so other people can't see it.

## Run it
Double-click `index.html`. Nothing to install.

To share it as a single file, send `oneIIITg-standalone.html`.

## What works

| Page | What you can do |
|---|---|
| **Home** | See your next class and current meal, mark attendance, keep a task list, RSVP to events |
| **Academics** | Timetables for CSE and ECE, semesters 2, 4, 6 and 8, with sections and lab groups. Day and week views, export to Google Calendar |
| **Attendance** | Mark classes, see how many you can miss, and check what a few days away would do |
| **CGPA planner** | Work out your SGPA and CGPA, and the SGPA needed for a target |
| **Exams & Marks** | For each subject: Quiz 1, Mid-Sem, Quiz 2, End-Sem (labs: Lab Mid-Sem, Lab End-Sem). See your seat, the question paper, your marks, and average, highest and lowest by section (S11 to S14) or lab group (G11 to G15) |
| **Papers & Notes** | Search, filter, vote, save, preview, share, and ask for papers |
| **Mess & Hostel** | Daily and weekly menu, meal ratings, hostel problems with a status |
| **Share a Cab** | Post or join trips and see the fare per person |
| **Lost & Found, Buy & Sell** | Post items with photos. Only the owner can edit a post |
| **Contacts** | National helplines (real) and campus numbers (dummies) |
| **Notices, Calendar, Clubs, Placements, Internships, Hackathons** | Browse, search, save and track |

Press `Ctrl+K` or `/` to search everything. There is a dark mode, and a layout for phones.

The public institute pages (home, departments, admissions, research) are also included.

The mess menu is based on [IIITDM Jabalpur's Mess-1 menu](https://www.iiitdmj.ac.in/mess.iiitdmj.ac.in/Mess-1-menu.pdf) (September 2024), with made-up snacks.

## Change the data
- `js/campus-data.js`: courses, timetables, papers, mess menu, cabs, contacts
- `js/data.js`: notices, events, clubs, posts, placements, internships, institute pages

Sample dates move forward automatically so the demo always looks current.

## For developers
Plain HTML, CSS and JavaScript. See [ARCHITECTURE.md](ARCHITECTURE.md).

```
node --test                      # run the tests
node tools/build-standalone.js   # rebuild the single-file version after changes
```

## Next
1. Real timetables, mess menu and contacts
2. Login for IIITG students and a shared database, so posts reach everyone
3. Interview experiences and course reviews
