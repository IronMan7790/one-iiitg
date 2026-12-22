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
  ],

  /* ---------------------------------------------------------
     Campus Groups Data (Replaces messy WhatsApp groups)
     --------------------------------------------------------- */
  marketItems: [
    {
      id: "m-1",
      title: "Hero Sprint 21-Gear Bicycle",
      category: "Cycle",
      price: 4500,
      condition: "Good",
      seller: "Rohan Verma (3rd Yr CSE)",
      hostel: "Boys Hostel A",
      contact: "rohan.verma@iiitg.ac.in",
      date: "2026-12-21",
      sold: false,
      desc: "Lightly used for 2 semesters. Comes with mudguards, lock, and bell. Perfect for Bongora campus & airport road rides."
    },
    {
      id: "m-2",
      title: "Casio fx-991EX ClassWiz Calculator",
      category: "Books & Study",
      price: 850,
      condition: "Like New",
      seller: "Ananya Das (2nd Yr ECE)",
      hostel: "Girls Hostel",
      contact: "ananya.das@iiitg.ac.in",
      date: "2026-12-20",
      sold: false,
      desc: "Original scientific calculator allowed in all mid-sem and end-sem exams. Barely used, cover included."
    },
    {
      id: "m-3",
      title: "CLRS Introduction to Algorithms (3rd Ed.)",
      category: "Books & Study",
      price: 600,
      condition: "Good",
      seller: "Siddharth Bora (4th Yr CSE)",
      hostel: "Boys Hostel B",
      contact: "siddharth.bora@iiitg.ac.in",
      date: "2026-12-19",
      sold: false,
      desc: "Clean pages, minimal pencil markings. Essential for CS102/CS201 and placement prep."
    },
    {
      id: "m-4",
      title: "Bajaj Room Cooler (Personal, 24L)",
      category: "Hostel Essentials",
      price: 3200,
      condition: "Used",
      seller: "Kunal Raj (4th Yr ECE)",
      hostel: "Boys Hostel A",
      contact: "kunal.raj@iiitg.ac.in",
      date: "2026-12-18",
      sold: false,
      desc: "Works great during Assam summers. Honey-comb pads cleaned last month. Pick up from Block A ground floor."
    },
    {
      id: "m-5",
      title: "TP-Link Gigabit Wi-Fi Router + 5m LAN",
      category: "Electronics",
      price: 950,
      condition: "Good",
      seller: "Meera Nair (3rd Yr CSE)",
      hostel: "Girls Hostel",
      contact: "meera.nair@iiitg.ac.in",
      date: "2026-12-16",
      sold: true,
      desc: "Dual-band router ideal for hostel LAN port setup. Includes power adapter and Cat6 cable."
    },
    {
      id: "m-6",
      title: "Ergonomic Study Chair + Footrest",
      category: "Hostel Essentials",
      price: 2100,
      condition: "Good",
      seller: "Priyansh Gupta (4th Yr CSE)",
      hostel: "Boys Hostel B",
      contact: "priyansh.g@iiitg.ac.in",
      date: "2026-12-14",
      sold: false,
      desc: "Mesh back chair with adjustable height. Selling early ahead of semester internship."
    }
  ],

  lostFoundItems: [
    {
      id: "lf-1",
      kind: "Lost",
      title: "Black Boat Airdopes Charging Case",
      location: "LT-1 (Back Row)",
      date: "2026-12-22",
      reporter: "Tanmay S. (1st Yr CSE)",
      contact: "tanmay.s@iiitg.ac.in",
      resolved: false,
      desc: "Left near the left-side power sockets after the 10 AM Digital Design class. Small scratch near hinge."
    },
    {
      id: "lf-2",
      kind: "Found",
      title: "IIITG Student ID Card (Lanyard Included)",
      location: "Central Library Stairs",
      date: "2026-12-21",
      reporter: "Library Desk / Security",
      contact: "Handed to Main Gate Guard",
      resolved: false,
      desc: "Blue IIITG lanyard found around 5:30 PM. Please collect from the Academic Block security desk after verification."
    },
    {
      id: "lf-3",
      kind: "Found",
      title: "Steel Water Bottle (Milton, Matte Blue)",
      location: "Hostel Mess Hall",
      date: "2026-12-20",
      reporter: "Mess Committee",
      contact: "mess.comm@iiitg.ac.in",
      resolved: false,
      desc: "Left on Table 4 during dinner. Kept near the mess manager counter."
    },
    {
      id: "lf-4",
      kind: "Lost",
      title: "Spiral Notebook — Discrete Math Notes",
      location: "CR-204",
      date: "2026-12-18",
      reporter: "Neha P. (1st Yr CSE)",
      contact: "neha.p@iiitg.ac.in",
      resolved: true,
      desc: "Green cover Classmate notebook containing proofs and tutorial solutions."
    }
  ],

  messMenu: {
    timings: {
      Breakfast: "07:30 – 09:30",
      Lunch: "12:15 – 14:15",
      Snacks: "17:00 – 18:15",
      Dinner: "19:30 – 21:30"
    },
    days: {
      Mon: {
        Breakfast: "Aloo Paratha, Curd, Pickle, Banana, Tea / Coffee",
        Lunch: "Rice, Dal Tadka, Mix Veg, Roti, Salad, Papad",
        Snacks: "Samosa, Green Chutney, Tea / Coffee",
        Dinner: "Jeera Rice, Paneer Butter Masala / Egg Curry, Roti, Gulab Jamun"
      },
      Tue: {
        Breakfast: "Idli, Sambar, Coconut Chutney, Boiled Egg / Sprouts, Tea",
        Lunch: "Rice, Rajma Masala, Aloo Jeera, Roti, Raita",
        Snacks: "Maggi / Veg Chowmein, Tea / Coffee",
        Dinner: "Rice, Yellow Dal Fry, Chicken Curry / Kadhai Paneer, Roti"
      },
      Wed: {
        Breakfast: "Poha, Jalebi, Roasted Peanuts, Milk / Tea",
        Lunch: "Rice, Dal Makhani, Cabbage Matar, Roti, Curd",
        Snacks: "Bread Pakora, Ketchup, Tea / Coffee",
        Dinner: "Fried Rice, Veg Manchurian, Chilli Paneer / Chilli Chicken, Ice Cream"
      },
      Thu: {
        Breakfast: "Poori Sabzi, Banana, Cornflakes, Tea / Coffee",
        Lunch: "Rice, Chole Masala, Bhindi Fry, Roti, Boondi Raita",
        Snacks: "Patties / Biscuits, Lemon Tea / Coffee",
        Dinner: "Rice, Masoor Dal, Seasonal Sabzi, Fish Curry / Malai Kofta, Kheer"
      },
      Fri: {
        Breakfast: "Masala Dosa, Sambar, Chutney, Egg / Fruit, Tea",
        Lunch: "Rice, Kadhi Pakora, Aloo Gobi, Roti, Fryums",
        Snacks: "Aloo Tikki Chaat, Tea / Coffee",
        Dinner: "Veg Pulao / Chicken Biryani, Mirchi Salan, Raita, Rasgulla"
      },
      Sat: {
        Breakfast: "Bread Omelette / Sandwich, Jam, Butter, Tea / Coffee",
        Lunch: "Khichdi, Aloo Chokha, Papad, Pickle, Curd",
        Snacks: "Pasta, Cold Drink / Tea",
        Dinner: "Rice, Dal Fry, Matar Paneer / Egg Bhurji, Roti, Sewai"
      },
      Sun: {
        Breakfast: "Chole Bhature, Lassi / Fruit, Tea / Coffee",
        Lunch: "Special Veg / Chicken Thali, Pulao, Sweet, Salad",
        Snacks: "French Fries, Sauce, Coffee",
        Dinner: "Rice, Dal Tadka, Dum Aloo, Roti, Fruit Custard"
      }
    }
  },

  hostelIssues: [
    {
      id: "hi-1",
      title: "Wi-Fi Access Point Dropping Frequently on 2nd Floor",
      category: "Wi-Fi / LAN",
      location: "Boys Hostel B · 2nd Floor",
      status: "In Progress",
      date: "2026-12-21",
      reporter: "Aarav Kalita",
      upvotes: 14,
      desc: "AP near rooms 210–218 disconnects every 20 minutes during late evening coding sessions."
    },
    {
      id: "hi-2",
      title: "Hot Water Geyser Not Heating in Wing C Washroom",
      category: "Maintenance",
      location: "Boys Hostel A · Wing C",
      status: "Open",
      date: "2026-12-20",
      reporter: "Vikram D.",
      upvotes: 9,
      desc: "Needed urgently due to cold Guwahati mornings."
    },
    {
      id: "hi-3",
      title: "Breakfast Tea Too Diluted & Cups Running Short",
      category: "Mess",
      location: "Common Mess Hall",
      status: "Open",
      date: "2026-12-19",
      reporter: "Ritu M.",
      upvotes: 22,
      desc: "Between 8:45 AM and 9:15 AM peak rush, cups run out repeatedly."
    },
    {
      id: "hi-4",
      title: "Corridor Tube Light Flickering Outside Room 104",
      category: "Electrical",
      location: "Girls Hostel · 1st Floor",
      status: "Resolved",
      date: "2026-12-15",
      reporter: "Sneha R.",
      upvotes: 5,
      desc: "Replaced by maintenance electrician on Dec 17."
    }
  ],

  placements: [
    {
      id: "pl-1",
      company: "Atlassian (Sample Drive)",
      role: "Software Development Engineer — I",
      ctc: "₹52 LPA",
      location: "Bengaluru / Hybrid",
      branches: ["CSE", "ECE"],
      minCgpa: 7.5,
      batch: "2027 Passing Out",
      deadline: "2026-12-29",
      mode: "On-Campus",
      desc: "Full-time SDE role across Jira & Confluence platform teams. Online coding round followed by 2 technical + 1 values interview."
    },
    {
      id: "pl-2",
      company: "Texas Instruments (Sample)",
      role: "Analog / Digital Design Engineer",
      ctc: "₹28 LPA",
      location: "Bengaluru",
      branches: ["ECE"],
      minCgpa: 7.0,
      batch: "2027 Passing Out",
      deadline: "2027-01-03",
      mode: "On-Campus",
      desc: "Core VLSI & embedded systems profile. Written test focuses on digital design, analog circuits, and signals."
    },
    {
      id: "pl-3",
      company: "Microsoft (Sample Drive)",
      role: "Software Engineer",
      ctc: "₹46 LPA",
      location: "Hyderabad / Noida",
      branches: ["CSE", "ECE"],
      minCgpa: 7.5,
      batch: "2027 Passing Out",
      deadline: "2027-01-06",
      mode: "On-Campus",
      desc: "Cloud & AI engineering teams. Strong fundamentals in DSA, OS, DBMS, and clean system coding expected."
    },
    {
      id: "pl-4",
      company: "QuantBox (Sample Drive)",
      role: "C++ Systems Developer",
      ctc: "₹60 LPA",
      location: "Gurugram / Mumbai",
      branches: ["CSE"],
      minCgpa: 8.8,
      batch: "2027 Passing Out",
      deadline: "2027-01-10",
      mode: "On-Campus",
      desc: "Low-latency C++20 trading infrastructure. Requires strong algorithms, OS internals, and probability skills."
    },
    {
      id: "pl-5",
      company: "Infosys Specialist Programmer",
      role: "Specialist Programmer (L1/L2)",
      ctc: "₹9.5 – 16 LPA",
      location: "Pan India",
      branches: ["CSE", "ECE"],
      minCgpa: 6.5,
      batch: "2027 Passing Out",
      deadline: "2027-01-14",
      mode: "Pool / On-Campus",
      desc: "Open to all eligible B.Tech & M.Tech students without active backlogs. Focuses on problem solving & full-stack basics."
    }
  ],

  internships: [
    {
      id: "in-1",
      org: "Google India (Sample)",
      role: "STEP Internship (1st & 2nd Year)",
      type: "Off-Campus",
      stipend: "₹1,00,000 / mo",
      duration: "10–12 Weeks · Summer",
      eligibility: "1st & 2nd Yr B.Tech (CSE/ECE)",
      deadline: "2027-01-08",
      location: "Bengaluru / Hyderabad",
      desc: "Designed specifically for early-year undergraduates. Apply with resume, projects, and solid C++/Python/Java basics."
    },
    {
      id: "in-2",
      org: "IIT Guwahati — Mehta School of DS&AI",
      role: "Summer Research Intern (SRIP)",
      type: "Research / IITs",
      stipend: "₹10,000 / mo (Certificate)",
      duration: "8 Weeks · May–July",
      eligibility: "2nd & 3rd Yr UG (All Branches)",
      deadline: "2027-01-25",
      location: "IIT Guwahati Campus",
      desc: "Faculty-mentored lab projects in NLP, computer vision, robotics, and graph ML right next door in Guwahati."
    },
    {
      id: "in-3",
      org: "Razorpay (Sample)",
      role: "Frontend / Full-Stack Intern",
      type: "Remote",
      stipend: "₹45,000 / mo",
      duration: "3–6 Months",
      eligibility: "2nd–4th Yr (Any Branch)",
      deadline: "2027-01-05",
      location: "Remote / Bengaluru",
      desc: "Build payment dashboard interfaces with React/TypeScript. GitHub portfolio and live deployed project strongly preferred."
    },
    {
      id: "in-4",
      org: "IIT Bombay — FOSSEE",
      role: "Open Source Summer Fellowship",
      type: "Research / IITs",
      stipend: "₹15,000 / mo",
      duration: "2 Months · Remote",
      eligibility: "1st–4th Yr (All Branches)",
      deadline: "2027-02-10",
      location: "Remote (IIT Bombay)",
      desc: "Contribute to open-source scientific tools, web apps, Python libraries, and documentation. Great for beginners!"
    },
    {
      id: "in-5",
      org: "Amazon India (Sample)",
      role: "SDE Intern — 2027 Batch",
      type: "On-Campus",
      stipend: "₹1,10,000 / mo",
      duration: "2 Months · Summer",
      eligibility: "3rd Yr B.Tech (CSE/ECE)",
      deadline: "2027-01-12",
      location: "Bengaluru / Chennai",
      desc: "On-campus internship drive routed through the IIITG CDC portal. Online assessment covers DSA + CS fundamentals."
    }
  ],

  externalEvents: [
    {
      id: "ex-1",
      host: "IIT Guwahati",
      eventName: "Techniche — Inter-College Hackathon & Events",
      category: "Hackathon",
      mode: "In-Person",
      prize: "₹5,00,000+ Pool",
      teamSize: "2–4 Members",
      date: "2027-01-29",
      deadline: "2027-01-15",
      eligibility: "Open to all IIITG students",
      desc: "Annual techno-management festival inviting IIITG coding, robotics, and product teams to compete across North-East India."
    },
    {
      id: "ex-2",
      host: "IIM Shillong",
      eventName: "Khlurthma — National Case & Product Challenge",
      category: "Case Comp",
      mode: "Hybrid",
      prize: "₹1,80,000 Pool",
      teamSize: "2–3 Members",
      date: "2027-02-06",
      deadline: "2027-01-18",
      eligibility: "UG & PG (All Branches)",
      desc: "Business strategy, product teardown, and tech consulting case competition. Great exposure to product management roles."
    },
    {
      id: "ex-3",
      host: "IIT Bombay",
      eventName: "Techfest — CoDecode & AI Challenge",
      category: "Tech Fest",
      mode: "Online + Finals",
      prize: "₹4,00,000 Pool",
      teamSize: "1–3 Members",
      date: "2027-02-14",
      deadline: "2027-01-22",
      eligibility: "Open to all College IDs",
      desc: "Flagship competitive programming and applied AI problem statements with travel grants for shortlisted finalists."
    },
    {
      id: "ex-4",
      host: "IIM Calcutta",
      eventName: "Intaglio — Tech-Fin Analytics Conclave",
      category: "Case Comp",
      mode: "Online",
      prize: "₹1,20,000 Pool",
      teamSize: "2–4 Members",
      date: "2027-01-24",
      deadline: "2027-01-11",
      eligibility: "Open to B.Tech / M.Tech",
      desc: "Data analytics and fintech product pitch inviting engineering teams from IIITs, NITs, and IITs."
    },
    {
      id: "ex-5",
      host: "NIT Silchar",
      eventName: "Tecnoesis — East India Code & Robotics Meet",
      category: "Hackathon",
      mode: "In-Person",
      prize: "₹2,50,000 Pool",
      teamSize: "2–4 Members",
      date: "2027-02-20",
      deadline: "2027-02-01",
      eligibility: "Open to NE Institutes",
      desc: "36-hour hackathon, line-follower track, and algorithmic coding marathon inviting IIITG contingencies."
    },
    {
      id: "ex-6",
      host: "IIT Delhi",
      eventName: "Tryst — Systems & Open Source Sprint",
      category: "Workshop",
      mode: "Online",
      prize: "Certificates + Swag",
      teamSize: "Solo / Pair",
      date: "2027-03-04",
      deadline: "2027-02-18",
      eligibility: "1st–4th Yr Students",
      desc: "Virtual weekend sprint on Linux, Git workflows, Docker, and cloud deployment open to beginners."
    }
  ]
};
