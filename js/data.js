/* =========================================================
   OneIIITG — Structured Campus & Demo Data
   Authentic IIIT Guwahati structure (departments, boards,
   clubs, fests) + clearly labeled sample student records.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

window.OneIIITG.DATA = {
  institute: {
    name: "Indian Institute of Information Technology Guwahati",
    shortName: "IIITG",
    portalName: "OneIIITG",
    location: "Bongora, Guwahati — 781015, Assam",
    established: "2013",
    status: "Institute of National Importance",
    tagline: "A fast, distraction-free web portal built around how students actually live and study at IIITG.",
    metrics: [
      { value: "4", label: "Academic Departments", sub: "CSE · ECE · Math & Sci · HSS" },
      { value: "16+", label: "Active Student Clubs", sub: "Across 4 Gymkhana Boards" },
      { value: "3", label: "Flagship Annual Fests", sub: "Yuvaan · Entropy · Sankalp" },
      { value: "B.Tech–Ph.D", label: "Degree Programs", sub: "UG · PG · Doctoral Research" }
    ]
  },

  departments: [
    {
      code: "CSE",
      name: "Computer Science and Engineering",
      head: "Sample HoD (CSE)",
      programs: "B.Tech · M.Tech · Ph.D.",
      focus: "Algorithms, Systems, AI/ML, Networks, Security, Software Engineering",
      labs: ["Computing Lab I & II", "AI & Vision Lab", "Systems & Networking Lab"],
      summary: "Core computing curriculum starting from the very first year, blending strong theoretical foundations with hands-on software and systems engineering."
    },
    {
      code: "ECE",
      name: "Electronics and Communication Engineering",
      head: "Sample HoD (ECE)",
      programs: "B.Tech · M.Tech · Ph.D.",
      focus: "VLSI, Embedded Systems, Signal Processing, RF & Communications",
      labs: ["Digital & Analog Circuits Lab", "VLSI Design Lab", "Communication Systems Lab"],
      summary: "Hardware-to-signal engineering covering modern communication architectures, chip design, IoT hardware, and embedded computation."
    },
    {
      code: "MAT",
      name: "Science and Mathematics",
      head: "Sample HoD (Sci & Math)",
      programs: "Core UG Courses · Ph.D.",
      focus: "Probability, Linear Algebra, Discrete Math, Optimization, Applied Physics",
      labs: ["Computational Mathematics Cell", "Applied Physics Lab"],
      summary: "Delivers rigorous mathematical and scientific foundations powering both CSE and ECE problem-solving, modeling, and research."
    },
    {
      code: "HSS",
      name: "Humanities and Social Sciences",
      head: "Sample HoD (HSS)",
      programs: "Core & Elective Courses · Ph.D.",
      focus: "Economics, English, Linguistics, Political Science, Entrepreneurship",
      labs: ["Language & Communication Studio"],
      summary: "Broadens technical education with economics, communication, ethics, commerce, and critical social inquiry."
    }
  ],

  faculty: [
    { name: "Dr. A. Sharma (Sample)", dept: "CSE", role: "Associate Professor", area: "Algorithms & Graph Theory", office: "AB-312", email: "a.sharma@iiitg.ac.in" },
    { name: "Dr. P. Das (Sample)", dept: "CSE", role: "Assistant Professor", area: "Machine Learning & NLP", office: "AB-318", email: "p.das@iiitg.ac.in" },
    { name: "Dr. R. Barman (Sample)", dept: "CSE", role: "Assistant Professor", area: "Operating Systems & Security", office: "AB-305", email: "r.barman@iiitg.ac.in" },
    { name: "Dr. S. Kalita (Sample)", dept: "ECE", role: "Associate Professor", area: "VLSI & Low-Power Circuits", office: "AB-214", email: "s.kalita@iiitg.ac.in" },
    { name: "Dr. M. Gogoi (Sample)", dept: "ECE", role: "Assistant Professor", area: "Wireless & 6G Communications", office: "AB-220", email: "m.gogoi@iiitg.ac.in" },
    { name: "Dr. N. Borah (Sample)", dept: "MAT", role: "Associate Professor", area: "Linear Algebra & Optimization", office: "AB-119", email: "n.borah@iiitg.ac.in" },
    { name: "Dr. K. Saikia (Sample)", dept: "MAT", role: "Assistant Professor", area: "Probability & Stochastic Processes", office: "AB-122", email: "k.saikia@iiitg.ac.in" },
    { name: "Dr. T. Roy (Sample)", dept: "HSS", role: "Assistant Professor", area: "Development Economics & Policy", office: "AB-106", email: "t.roy@iiitg.ac.in" }
  ],

  admissions: [
    {
      program: "B.Tech (CSE & ECE)",
      channel: "JoSAA / CSAB",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with PCM & JEE Main rank",
      window: "June – August (Annual)"
    },
    {
      program: "M.Tech (CSE & ECE)",
      channel: "CCMT / Institute Mode",
      duration: "2 Years (4 Semesters)",
      eligibility: "B.E./B.Tech in relevant branch + GATE",
      window: "April – July (Annual)"
    },
    {
      program: "Ph.D. (All Departments)",
      channel: "Institute Written & Interview",
      duration: "3–5 Years",
      eligibility: "Master's degree in relevant discipline",
      window: "Monsoon & Winter Cycles"
    }
  ],

  researchHighlights: [
    {
      id: "res-1",
      group: "AI & Systems (CSE)",
      title: "Low-Latency Edge Inference for Multilingual Assamese Speech",
      venue: "Demo Highlight · 2026",
      summary: "Sample research entry illustrating how department labs can showcase publications, datasets, and open undergraduate project openings."
    },
    {
      id: "res-2",
      group: "VLSI & Comm (ECE)",
      title: "Energy-Efficient Reconfigurable Front-Ends for Next-Gen IoT Nodes",
      venue: "Demo Highlight · 2026",
      summary: "Placeholder publication card structured for clean browsing by topic, faculty advisor, and funding agency."
    },
    {
      id: "res-3",
      group: "Applied Math (MAT)",
      title: "Spectral Methods for Sparse Network Anomaly Detection",
      venue: "Demo Highlight · 2026",
      summary: "Cross-departmental work bridging graph theory, linear algebra, and practical network telemetry."
    },
    {
      id: "res-4",
      group: "Policy & Tech (HSS)",
      title: "Digital Infrastructure Adoption in Northeast India Higher Education",
      venue: "Demo Highlight · 2026",
      summary: "Empirical study slot demonstrating how HSS research sits cleanly alongside engineering output."
    }
  ],

  fests: [
    {
      name: "Yuvaan",
      season: "February · Flagship",
      type: "Techno-Cultural & Sports",
      summary: "IIITG's signature annual festival uniting music, dance, drama, art, coding, robotics, and sports across Northeast India."
    },
    {
      name: "Entropy / Invicta",
      season: "Monsoon / Winter",
      type: "Tech & Sports",
      summary: "Semester-level competitive arenas featuring hackathons, CP contests, esports, athletics, and inter-batch showdowns."
    },
    {
      name: "Sankalp",
      season: "Annual",
      type: "Welfare & Outreach",
      summary: "Dedicated to social impact, mental health awareness, blood donation drives, sustainability, and campus cleanliness."
    }
  ],

  defaultProfile: {
    name: "Aarav Kalita",
    rollNo: "2601042",
    branch: "Computer Science & Engineering",
    program: "B.Tech",
    semester: "Semester II · Winter 2027",
    batch: "2026–2030",
    email: "aarav.kalita@iiitg.ac.in",
    hostel: "Boys Hostel · Block B · Room 214",
    advisor: "Dr. A. Sharma (Sample)",
    priorCredits: 22,
    priorCgpa: 8.64,
    totalDegreeCredits: 160
  },

  courses: [
    {
      code: "CS102",
      name: "Data Structures",
      credits: 4,
      type: "Core",
      instructor: "Dr. A. Sharma",
      room: "LT-1",
      attended: 22,
      total: 25,
      defaultGrade: "AA",
      resources: ["Stacks & Queues Notes (PDF)", "Trees & Graphs PYQs (2024–25)", "Lab Assignment Set 1–6"]
    },
    {
      code: "CS112",
      name: "Data Structures Lab",
      credits: 2,
      type: "Lab",
      instructor: "Dr. A. Sharma + TAs",
      room: "CL-2",
      attended: 9,
      total: 10,
      defaultGrade: "AA",
      resources: ["C/C++ Starter Templates", "Linked List Practice Sheet"]
    },
    {
      code: "EC102",
      name: "Digital Design",
      credits: 4,
      type: "Core",
      instructor: "Dr. S. Kalita",
      room: "LT-2",
      attended: 17,
      total: 24,
      defaultGrade: "AB",
      resources: ["K-Map Simplification Cheat Sheet", "Mid-Sem PYQ Archive", "Flip-Flops & FSM Deck"]
    },
    {
      code: "MA102",
      name: "Linear Algebra & Differential Eq.",
      credits: 4,
      type: "Core",
      instructor: "Dr. N. Borah",
      room: "LT-1",
      attended: 19,
      total: 26,
      defaultGrade: "BB",
      resources: ["Eigenvalues Worked Examples", "Tutorial Sheets 1–5"]
    },
    {
      code: "CS104",
      name: "Discrete Mathematics",
      credits: 3,
      type: "Core",
      instructor: "Dr. P. Das",
      room: "CR-204",
      attended: 16,
      total: 18,
      defaultGrade: "AB",
      resources: ["Logic & Proofs Handbook", "Combinatorics Problem Set"]
    },
    {
      code: "HS102",
      name: "Principles of Economics",
      credits: 3,
      type: "HSS",
      instructor: "Dr. T. Roy",
      room: "CR-102",
      attended: 11,
      total: 15,
      defaultGrade: "AB",
      resources: ["Microeconomics Slides", "Short Case Readings"]
    }
  ],

  gradePoints: {
    AA: 10,
    AB: 9,
    BB: 8,
    BC: 7,
    CC: 6,
    CD: 5,
    DD: 4,
    FF: 0
  },

  timetable: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    slots: [
      {
        time: "09:00–10:00",
        Mon: { code: "CS102", name: "Data Structures", room: "LT-1", kind: "lec" },
        Tue: { code: "MA102", name: "Linear Algebra", room: "LT-1", kind: "lec" },
        Wed: { code: "EC102", name: "Digital Design", room: "LT-2", kind: "lec" },
        Thu: { code: "CS102", name: "Data Structures", room: "LT-1", kind: "lec" },
        Fri: { code: "CS104", name: "Discrete Math", room: "CR-204", kind: "lec" }
      },
      {
        time: "10:00–11:00",
        Mon: { code: "EC102", name: "Digital Design", room: "LT-2", kind: "lec" },
        Tue: { code: "CS104", name: "Discrete Math", room: "CR-204", kind: "lec" },
        Wed: { code: "MA102", name: "Linear Algebra", room: "LT-1", kind: "lec" },
        Thu: { code: "HS102", name: "Economics", room: "CR-102", kind: "lec" },
        Fri: { code: "EC102", name: "Digital Design", room: "LT-2", kind: "lec" }
      },
      {
        time: "11:15–12:15",
        Mon: { code: "MA102", name: "Linear Algebra", room: "LT-1", kind: "lec" },
        Tue: { code: "HS102", name: "Economics", room: "CR-102", kind: "lec" },
        Wed: { code: "CS102", name: "Data Structures", room: "LT-1", kind: "lec" },
        Thu: { code: "MA102", name: "MA102 Tutorial", room: "CR-202", kind: "tut" },
        Fri: { code: "HS102", name: "Economics", room: "CR-102", kind: "lec" }
      },
      {
        time: "14:00–16:00",
        Mon: { code: "CS112", name: "Data Structures Lab", room: "CL-2", kind: "lab" },
        Tue: null,
        Wed: { code: "CS104", name: "CS104 Problem Session", room: "CR-204", kind: "tut" },
        Thu: null,
        Fri: { code: "EC102", name: "Digital Logic Practice", room: "ECE Lab", kind: "lab" }
      }
    ]
  },

  notices: [
    {
      id: "n-1",
      date: "2026-12-20",
      category: "Urgent",
      source: "Academic Section",
      title: "Winter 2027 Course Registration Window Closes on Dec 28",
      pinned: true,
      body: "All B.Tech, M.Tech, and Ph.D. students are requested to verify their Monsoon 2026 backlog status and submit Winter 2027 elective preferences before 11:59 PM on December 28, 2026. Late requests require approval from the Faculty Advisor and Head of Department.",
      attachments: ["Winter_2027_Course_List_Demo.pdf", "Registration_Checklist.pdf"]
    },
    {
      id: "n-2",
      date: "2026-12-19",
      category: "Gymkhana",
      source: "Students' Gymkhana Council",
      title: "Yuvaan 2027 Organizing Team & Volunteer Calls Now Open",
      pinned: true,
      body: "Applications are open for Design, Web/App, Hospitality, Sponsorship, and Events verticals for Yuvaan 2027. First-year students are strongly encouraged to apply—no prior fest experience needed.",
      attachments: ["Yuvaan_2027_Verticals_Brief.pdf"]
    },
    {
      id: "n-3",
      date: "2026-12-18",
      category: "Academic",
      source: "CSE Department",
      title: "CS102 Data Structures Orientation & Lab Group Allocation",
      pinned: false,
      body: "Group A and Group B assignments for CS112 Data Structures Lab are finalized. Lab sessions begin in the first teaching week of January at Computing Lab 2 (CL-2). Please bring your institute ID card.",
      attachments: ["CS112_Lab_Groups_Demo.csv"]
    },
    {
      id: "n-4",
      date: "2026-12-16",
      category: "Hostel & Mess",
      source: "Hostel Office",
      title: "Winter Mess Menu Feedback Form & Committee Meeting",
      pinned: false,
      body: "The monthly mess review meeting will take place this Friday at 6:30 PM in the Hostel Common Room. Submit breakfast, lunch, snacks, and dinner suggestions through the feedback sheet beforehand.",
      attachments: []
    },
    {
      id: "n-5",
      date: "2026-12-14",
      category: "Exam",
      source: "Controller of Exams",
      title: "Tentative Academic Calendar: Mid-Sem & End-Sem Dates (Winter 2027)",
      pinned: false,
      body: "Tentative evaluation slots for Winter 2027 are published for student planning: Mid-Semester Examinations from Feb 22–26, 2027 and End-Semester Examinations from Apr 26–May 5, 2027. Subject to Senate confirmation.",
      attachments: ["Winter_2027_Calendar_Tentative.pdf"]
    },
    {
      id: "n-6",
      date: "2026-12-12",
      category: "Placement",
      source: "Training & Placement Cell",
      title: "Winter Break CP & Resume Bootcamp for 1st & 2nd Year Students",
      pinned: false,
      body: "Senior mentors from the Programming Club and Placement Cell will run three hands-on sessions covering Git/GitHub, DSA roadmaps, and building your first deployable web project.",
      attachments: ["Bootcamp_Schedule_Demo.pdf"]
    },
    {
      id: "n-7",
      date: "2026-12-10",
      category: "Gymkhana",
      source: "Technical Board",
      title: "GDSC & Mavericks Joint Intro to Web + ML Sprint",
      pinned: false,
      body: "Open to all branches. Bring a laptop with VS Code and Git installed. Teams of 2–3 will ship a mini prototype over the weekend with senior code reviews.",
      attachments: []
    },
    {
      id: "n-8",
      date: "2026-12-08",
      category: "Academic",
      source: "Central Library",
      title: "Extended Library Reading Room Hours During Exam Weeks",
      pinned: false,
      body: "The Central Library reading hall will stay open until 1:00 AM during Mid-Sem and End-Sem examination weeks. Digital journal access remains available 24/7 via campus network.",
      attachments: []
    }
  ],

  clubs: [
    { id: "c-prog", name: "Programming Club", board: "Technical", tagline: "Competitive programming, hackathons & ICPC prep", meet: "Thu · 6:00 PM · CL-1", lead: "Student Lead (Demo)", desc: "IIITG's core coding community running weekly contests, DSA discussions, open-source sprints, and ACM-ICPC training." },
    { id: "c-robo", name: "TechnoCrats", board: "Technical", tagline: "Robotics, embedded hardware & autonomous builds", meet: "Sat · 4:00 PM · Makers Lab", lead: "Student Lead (Demo)", desc: "Hands-on club building line followers, drones, ROS bots, and participating in national robotics challenges." },
    { id: "c-mav", name: "Mavericks", board: "Technical", tagline: "Machine learning, AI reading groups & Kaggle", meet: "Wed · 6:30 PM · CR-204", lead: "Student Lead (Demo)", desc: "Explores deep learning, computer vision, NLP, and applied research papers through collaborative student projects." },
    { id: "c-gdsc", name: "Google Developer Student Club", board: "Technical", tagline: "Web, mobile, cloud & open developer workshops", meet: "Fri · 5:30 PM · LT-2", lead: "Student Lead (Demo)", desc: "Runs beginner-friendly sessions on HTML/CSS/JS, React, Flutter, cloud deployments, and community app builds." },

    { id: "c-tarang", name: "Tarang", board: "Cultural", tagline: "Music club — vocals, bands & jam sessions", meet: "Tue & Fri · 7:00 PM · Music Room", lead: "Student Lead (Demo)", desc: "Brings together vocalists, instrumentalists, and producers for acoustic nights, fest concerts, and inter-college battles." },
    { id: "c-ddaz", name: "D-Dazzlers", board: "Cultural", tagline: "Contemporary, hip-hop & classical dance crew", meet: "Daily · 6:30 PM · Activity Hall", lead: "Student Lead (Demo)", desc: "Official dance collective representing IIITG at Yuvaan and external cultural festivals across the country." },
    { id: "c-afs", name: "Afsaane", board: "Cultural", tagline: "Stage plays, nukkad natak & scriptwriting", meet: "Wed · 7:00 PM · Open Air Stage", lead: "Student Lead (Demo)", desc: "Theater and dramatics society focusing on street plays, stage productions, improvisation, and storytelling." },
    { id: "c-kal", name: "Kalrav", board: "Cultural", tagline: "Debate, creative writing, poetry & MUN", meet: "Sat · 5:00 PM · CR-104", lead: "Student Lead (Demo)", desc: "Literary club hosting parliamentary debates, open mics, essay competitions, and campus magazines." },
    { id: "c-bio", name: "BioSkopien", board: "Cultural", tagline: "Film screenings, editing & short filmmaking", meet: "Sun · 7:30 PM · LT-1", lead: "Student Lead (Demo)", desc: "Curates weekend cinema screenings, cinematography workshops, and student short-film showcases." },
    { id: "c-prash", name: "Prashnatantra", board: "Cultural", tagline: "General, tech, sports & pop-culture quizzing", meet: "Thu · 7:00 PM · CR-101", lead: "Student Lead (Demo)", desc: "Sharpens curiosity with rapid-fire league quizzes, thematic trivia nights, and inter-institute quizzing circuits." },
    { id: "c-port", name: "Portraiture", board: "Cultural", tagline: "Photography, visual storytelling & fest coverage", meet: "Sat · 6:00 AM · Campus Walk", lead: "Student Lead (Demo)", desc: "Documents campus life, architecture, portraits, and festivals while mentoring beginners in composition and editing." },
    { id: "c-alan", name: "Alankrit", board: "Cultural", tagline: "Fine arts, sketching, painting & digital art", meet: "Sun · 4:00 PM · Art Room", lead: "Student Lead (Demo)", desc: "Creative studio for traditional painting, calligraphy, poster art, and Yuvaan campus installations." },
    { id: "c-over", name: "Overbooked", board: "Cultural", tagline: "Reading circles, book swaps & discussions", meet: "Alt Sun · 5:00 PM · Library Lawn", lead: "Student Lead (Demo)", desc: "Relaxed community for fiction, non-fiction, and sci-fi readers looking to share books and thoughtful conversations." },

    { id: "c-sport", name: "Sports Board", board: "Sports", tagline: "Football, cricket, badminton, TT, chess & more", meet: "Daily · 5:30 PM · Campus Grounds", lead: "Sports Secy (Demo)", desc: "Coordinates outdoor and indoor sports teams, equipment issuing, coaching slots, and inter-IIIT tournaments." },

    { id: "c-eco", name: "Eco & Outreach Club", board: "Welfare", tagline: "Sustainability drives, plantations & outreach", meet: "Sat · 10:00 AM · Main Gate", lead: "Student Lead (Demo)", desc: "Drives campus green initiatives, recycling awareness, village teaching drives, and Sankalp social campaigns." },
    { id: "c-health", name: "Health Club & GEG", board: "Welfare", tagline: "Wellness, fitness, mental health & peer support", meet: "Sun · 8:00 AM · Activity Hall", lead: "Student Lead (Demo)", desc: "Promotes physical fitness, mental well-being, awareness talks, and inclusive support across the student community." }
  ],

  events: [
    { id: "e-1", date: "2026-12-20", time: "18:00", title: "OneIIITG Concept Review & Open Feedback", category: "Technical", organizer: "Programming Club", clubId: "c-prog", venue: "LT-1", rsvpBase: 42, desc: "Open meetup to collect student pain points on the existing IIITG website and prioritize v1 portal modules." },
    { id: "e-2", date: "2026-12-22", time: "17:30", title: "Web Dev Zero-to-Live Workshop (HTML/CSS/JS)", category: "Technical", organizer: "Google Developer Student Club", clubId: "c-gdsc", venue: "CL-2", rsvpBase: 86, desc: "Beginner session covering layout systems, responsive design, and deploying your first static site on GitHub Pages." },
    { id: "e-3", date: "2026-12-24", time: "19:00", title: "Winter Acoustic Night", category: "Cultural", organizer: "Tarang", clubId: "c-tarang", venue: "Open Air Stage", rsvpBase: 118, desc: "Unplugged evening featuring freshman ensembles, solo vocals, and open jam slots." },
    { id: "e-4", date: "2026-12-26", time: "16:00", title: "Inter-Batch Rapid Chess Knockout", category: "Sports", organizer: "Sports Board", clubId: "c-sport", venue: "Activity Hall", rsvpBase: 54, desc: "10+0 Swiss rounds followed by knockout finals. Open to all B.Tech, M.Tech, and Ph.D. students." },
    { id: "e-5", date: "2026-12-28", time: "23:59", title: "Winter 2027 Course Registration Deadline", category: "Academic", organizer: "Academic Section", clubId: null, venue: "Online Portal", rsvpBase: 0, desc: "Final deadline to confirm your Winter 2027 courses and elective choices before late penalties apply." },
    { id: "e-6", date: "2026-12-30", time: "18:30", title: "Campus Cleanliness & Winter Donation Drive", category: "Welfare", organizer: "Eco & Outreach Club", clubId: "c-eco", venue: "Academic Block Lawn", rsvpBase: 39, desc: "Volunteer drive ahead of the New Year collecting warm clothes and books for local outreach partners." },
    { id: "e-7", date: "2027-01-04", time: "09:00", title: "Winter 2027 Classes Commence", category: "Academic", organizer: "Academic Section", clubId: null, venue: "All Lecture Halls", rsvpBase: 0, desc: "First instructional day for the Winter 2027 semester. Attendance tracking begins from Lecture 1." },
    { id: "e-8", date: "2027-01-08", time: "18:00", title: "Bi-Weekly CodeSprint #14", category: "Technical", organizer: "Programming Club", clubId: "c-prog", venue: "CL-1 & Online", rsvpBase: 103, desc: "2-hour Div 2/3 style contest with editorial walkthrough immediately afterward." },
    { id: "e-9", date: "2027-01-12", time: "19:30", title: "Midnight Indie Film Screening", category: "Cultural", organizer: "BioSkopien", clubId: "c-bio", venue: "LT-1", rsvpBase: 74, desc: "Curated screening followed by a 20-minute cinematography & storytelling discussion." },
    { id: "e-10", date: "2027-01-16", time: "15:00", title: "Intro to Transformers & Paper Reading #1", category: "Technical", organizer: "Mavericks", clubId: "c-mav", venue: "CR-204", rsvpBase: 61, desc: "Gentle visual walkthrough of attention mechanisms for first- and second-year students." },
    { id: "e-11", date: "2027-01-23", time: "10:00", title: "Robotics Hardware Bootcamp (Arduino/ESP32)", category: "Technical", organizer: "TechnoCrats", clubId: "c-robo", venue: "Makers Lab", rsvpBase: 48, desc: "Sensor interfacing and mini-bot assembly session with shared lab kits provided." },
    { id: "e-12", date: "2027-02-12", time: "10:00", title: "Yuvaan 2027 — Opening Ceremony (Demo Date)", category: "Fest", organizer: "Students' Gymkhana Council", clubId: null, venue: "Main Campus Ground", rsvpBase: 320, desc: "Placeholder kickoff for IIITG's flagship techno-cultural and sports festival." },
    { id: "e-13", date: "2027-02-22", time: "09:30", title: "Mid-Semester Examinations Begin (Tentative)", category: "Exam", organizer: "Controller of Exams", clubId: null, venue: "LT-1, LT-2, CR Blocks", rsvpBase: 0, desc: "Sample mid-semester exam start date based on the tentative Winter 2027 academic calendar." }
  ]
};
