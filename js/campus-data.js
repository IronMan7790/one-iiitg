/* =========================================================
   OneIIITG — Dummy timetables, study library, cabs, contacts
   Everything here is sample data. Edit freely.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  const D = window.OneIIITG.DATA;

  // course(code, name, credits, type, instructor, room, attended, total, grade, topics)
  const course = (code, name, credits, type, instructor, room, attended, total, defaultGrade, topics) => ({
    code, name, credits, type, instructor, room, attended, total, defaultGrade, topics
  });

  const CATALOG = [
    // Semester II
    course("CS102", "Data Structures", 4, "Core", "Dr. A. Sharma", "LT-1", 22, 25, "AA", ["Stacks and queues", "Binary search trees", "Heaps", "Graph traversal"]),
    course("CS112", "Data Structures Lab", 2, "Lab", "Dr. A. Sharma", "CL-2", 9, 10, "AA", ["Linked lists in C", "Tree traversal programs", "Hash tables", "Sorting benchmarks"]),
    course("CS104", "Discrete Mathematics", 3, "Core", "Dr. P. Das", "CR-204", 16, 18, "AB", ["Logic and proofs", "Relations", "Combinatorics", "Graph theory"]),
    course("EC102", "Digital Design", 4, "Core", "Dr. S. Kalita", "LT-2", 17, 24, "AB", ["K-map simplification", "Flip-flops", "Finite state machines", "Multiplexers"]),
    course("EC104", "Network Theory", 3, "Core", "Dr. M. Gogoi", "CR-203", 15, 18, "BB", ["Thevenin and Norton theorems", "Transient analysis", "Two-port networks", "Resonance"]),
    course("EC112", "Digital Design Lab", 2, "Lab", "Dr. S. Kalita", "ECE Lab", 8, 10, "AA", ["Logic gates", "Adders", "Counters", "Verilog basics"]),
    course("MA102", "Linear Algebra", 4, "Core", "Dr. N. Borah", "LT-1", 19, 26, "BB", ["Vector spaces", "Eigenvalues", "Linear transformations", "Differential equations"]),
    course("HS102", "Principles of Economics", 3, "HSS", "Dr. T. Roy", "CR-102", 11, 15, "AB", ["Demand and supply", "Elasticity", "Market structures", "National income"]),
    // Semester IV
    course("CS202", "Operating Systems", 4, "Core", "Dr. R. Barman", "LT-2", 20, 24, "AB", ["Process scheduling", "Deadlocks", "Paging", "File systems"]),
    course("CS204", "Database Systems", 4, "Core", "Dr. P. Das", "LT-1", 21, 25, "AA", ["ER modelling", "Normalisation", "SQL joins", "Transactions"]),
    course("CS206", "Design & Analysis of Algorithms", 4, "Core", "Dr. A. Sharma", "LT-1", 17, 23, "BB", ["Divide and conquer", "Greedy methods", "Dynamic programming", "NP-completeness"]),
    course("CS212", "Systems Lab", 2, "Lab", "Dr. R. Barman", "CL-1", 9, 9, "AA", ["Shell scripting", "Fork and exec", "Threads", "SQL practice"]),
    course("EC202", "Analog Circuits", 4, "Core", "Dr. S. Kalita", "LT-2", 18, 23, "AB", ["BJT biasing", "MOSFET amplifiers", "Op-amps", "Frequency response"]),
    course("EC204", "Signals & Systems", 4, "Core", "Dr. M. Gogoi", "CR-203", 20, 24, "AB", ["Convolution", "Fourier transform", "Laplace transform", "Sampling"]),
    course("EC206", "Microprocessors", 3, "Core", "Dr. S. Kalita", "CR-205", 13, 18, "BB", ["8086 architecture", "Addressing modes", "Interrupts", "Memory interfacing"]),
    course("EC212", "Analog Circuits Lab", 2, "Lab", "Dr. S. Kalita", "ECE Lab", 9, 10, "AA", ["Rectifiers", "CE amplifier", "Op-amp filters", "Oscillators"]),
    course("MA202", "Probability & Statistics", 3, "Core", "Dr. K. Saikia", "CR-204", 15, 18, "AB", ["Bayes theorem", "Random variables", "Normal distribution", "Hypothesis testing"]),
    // Semester VI
    course("CS302", "Computer Networks", 4, "Core", "Dr. R. Barman", "LT-2", 19, 24, "AB", ["TCP congestion control", "IP addressing", "Routing", "DNS and HTTP"]),
    course("CS304", "Machine Learning", 4, "Core", "Dr. P. Das", "LT-1", 22, 24, "AA", ["Linear regression", "Decision trees", "SVMs", "Neural networks"]),
    course("CS306", "Compiler Design", 3, "Core", "Dr. A. Sharma", "CR-204", 12, 17, "BB", ["Lexical analysis", "LL and LR parsing", "Intermediate code", "Register allocation"]),
    course("CS312", "Networks Lab", 2, "Lab", "Dr. R. Barman", "CL-1", 8, 10, "AA", ["Socket programming", "Wireshark", "Routing simulation", "Client-server apps"]),
    course("CS352", "Cloud Computing", 3, "Elective", "Dr. P. Das", "CR-205", 14, 17, "AB", ["Virtualisation", "Containers", "Load balancing", "Serverless"]),
    course("EC302", "VLSI Design", 4, "Core", "Dr. S. Kalita", "LT-2", 19, 23, "AB", ["CMOS inverter", "Layout rules", "Timing analysis", "Low-power design"]),
    course("EC304", "Digital Communication", 4, "Core", "Dr. M. Gogoi", "CR-203", 17, 24, "BB", ["PCM", "Modulation schemes", "Matched filters", "Error-control coding"]),
    course("EC306", "Control Systems", 3, "Core", "Dr. M. Gogoi", "CR-205", 14, 17, "AB", ["Block diagrams", "Root locus", "Bode plots", "State space"]),
    course("EC312", "VLSI Lab", 2, "Lab", "Dr. S. Kalita", "ECE Lab", 9, 10, "AA", ["Inverter layout", "SPICE simulation", "Verilog synthesis", "DRC and LVS"]),
    course("EC352", "Embedded & IoT Systems", 3, "Elective", "Dr. S. Kalita", "ECE Lab", 15, 17, "AA", ["ARM Cortex-M", "I2C and SPI", "RTOS", "MQTT"]),
    course("HS302", "Professional Communication", 2, "HSS", "Dr. T. Roy", "CR-102", 10, 12, "AA", ["Technical reports", "Presentations", "Group discussion", "Email writing"]),
    // Semester VIII
    course("CS452", "Deep Learning", 3, "Elective", "Dr. P. Das", "LT-1", 14, 17, "AB", ["Backpropagation", "CNNs", "Transformers", "Regularisation"]),
    course("CS454", "Distributed Systems", 3, "Elective", "Dr. R. Barman", "CR-204", 12, 17, "AB", ["Logical clocks", "Consensus", "Replication", "Fault tolerance"]),
    course("CS498", "B.Tech Project", 8, "Project", "Dr. A. Sharma", "Project Lab", 11, 12, "AA", ["Problem statement", "Literature review", "Evaluation plan", "Report writing"]),
    course("EC452", "Wireless Communication", 3, "Elective", "Dr. M. Gogoi", "CR-203", 13, 16, "AB", ["Fading channels", "OFDM", "MIMO", "Cellular planning"]),
    course("EC454", "RF & Microwave Engineering", 3, "Elective", "Dr. S. Kalita", "CR-205", 11, 15, "BB", ["Transmission lines", "Smith chart", "S-parameters", "Antennas"]),
    course("EC498", "B.Tech Project", 8, "Project", "Dr. M. Gogoi", "Project Lab", 10, 12, "AA", ["Problem statement", "Literature review", "Evaluation plan", "Report writing"]),
    course("HS402", "Entrepreneurship", 3, "HSS", "Dr. T. Roy", "CR-102", 13, 15, "AA", ["Business models", "Customer discovery", "Funding", "Pitching"])
  ];

  // Rows = time slots, columns = Mon..Fri. "CODE/tut" or "CODE/lab" sets the class type.
  // Even lab groups (G12, G14) have the Mon/Tue and Wed/Thu afternoon sessions swapped.
  const _ = null;
  const PLANS = {
    "CSE-2": [
      ["CS102", "MA102", "EC102", "CS102", "CS104"],
      ["EC102", "CS104", "MA102", "HS102", "EC102"],
      ["MA102", "HS102", "CS102", "MA102/tut", "HS102"],
      ["CS112/lab", _, "CS104/tut", _, "EC102/lab"]
    ],
    "ECE-2": [
      ["EC102", "EC104", "MA102", "EC102", "MA102"],
      ["MA102", "CS102", "EC104", "CS102", "HS102"],
      ["CS102", "HS102", "EC102", "EC104", "CS102/tut"],
      [_, "EC112/lab", _, "MA102/tut", _]
    ],
    "CSE-4": [
      ["CS204", "CS202", "CS206", "CS204", "MA202"],
      ["CS202", "MA202", "CS204", "CS206", "CS202"],
      ["CS206", "CS204/tut", "MA202", "CS202", "CS206"],
      ["CS212/lab", _, "CS206/tut", _, _]
    ],
    "ECE-4": [
      ["EC204", "EC202", "EC206", "EC204", "EC202"],
      ["EC202", "MA202", "EC204", "EC202", "EC206"],
      ["MA202", "EC204", "MA202", "EC206", "EC204/tut"],
      ["EC212/lab", _, "EC206/lab", _, _]
    ],
    "CSE-6": [
      ["CS304", "CS302", "CS306", "CS304", "CS302"],
      ["CS302", "CS352", "CS304", "CS306", "CS352"],
      ["HS302", "CS306", "CS302", "HS302", "CS304/tut"],
      [_, "CS312/lab", _, "CS352/tut", _]
    ],
    "ECE-6": [
      ["EC302", "EC304", "EC306", "EC302", "EC304"],
      ["EC304", "EC306", "EC302", "EC352", "EC306"],
      ["HS302", "EC302", "EC304", "HS302", "EC352"],
      ["EC312/lab", _, "EC352/lab", _, _]
    ],
    "CSE-8": [
      ["CS452", _, "CS454", _, "CS452"],
      ["HS402", "CS454", "CS452", "HS402", _],
      [_, "HS402", _, "CS454", _],
      ["CS498/lab", _, "CS498/lab", _, "CS498/lab"]
    ],
    "ECE-8": [
      ["EC454", _, "EC452", _, "EC454"],
      ["HS402", "EC452", "EC454", "HS402", _],
      [_, "HS402", _, "EC452", _],
      ["EC498/lab", _, "EC498/lab", _, "EC498/lab"]
    ]
  };

  D.catalog = CATALOG;
  D.timetable = {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    slots: [["09:00", "10:00"], ["10:00", "11:00"], ["11:15", "12:15"], ["14:00", "16:00"]],
    plans: PLANS
  };
  D.branches = { CSE: "Computer Science & Engineering", ECE: "Electronics & Communication Engineering" };
  D.semesters = { 2: "II", 4: "IV", 6: "VI", 8: "VIII" };
  // Credits completed before the semester starts, used by the CGPA tools.
  D.priorCredits = { 2: 22, 4: 62, 6: 104, 8: 140 };

  /* ---------- Study library ---------- */
  const uploaders = ["Rohan V.", "Ananya D.", "Siddharth B.", "Meera N.", "Tanmay S.", "Neha P."];
  D.library = [];
  CATALOG.filter((c) => c.type !== "Project").forEach((c, i) => {
    const add = (type, year, title, n) =>
      D.library.push({
        id: `${c.code}-${type}-${year}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        code: c.code, type, year, title,
        by: uploaders[(i + n) % uploaders.length],
        votes: 4 + ((i * 7 + n * 11) % 38)
      });
    if (c.type === "Lab") {
      add("Notes", 2026, "Lab manual with worked programs", 0);
      add("Quiz", 2025, "Lab viva questions", 1);
      return;
    }
    add("End-Sem", 2026, "End-Semester question paper", 0);
    add("Mid-Sem", 2026, "Mid-Semester question paper", 1);
    add("End-Sem", 2025, "End-Semester question paper", 2);
    add("Notes", 2026, `Class notes: ${c.topics[0]} to ${c.topics[3].toLowerCase()}`, 3);
    if (i % 2 === 0) add("Assignment", 2026, `Tutorial sheet: ${c.topics[2].toLowerCase()}`, 4);
  });

  D.libraryRequests = [
    { id: "rq-1", code: "MA102", text: "Mid-Sem 2024 paper with solutions", by: "Neha P.", votes: 12 },
    { id: "rq-2", code: "CS206", text: "Handwritten notes on dynamic programming", by: "Tanmay S.", votes: 9 },
    { id: "rq-3", code: "EC204", text: "Quiz 1 papers from any year", by: "Ananya D.", votes: 5 }
  ];

  /* ---------- Cab sharing (dates are days from today) ---------- */
  D.cabPlaces = ["IIITG Campus", "Guwahati Airport", "Guwahati Railway Station", "Kamakhya Station", "Paltan Bazaar", "GS Road"];
  D.cabs = [
    { id: "cb-1", from: "IIITG Campus", to: "Guwahati Airport", day: 1, time: "06:30", seats: 4, taken: 2, fare: 600, host: "Rohan V. (3rd Yr CSE)", note: "Flight at 9:10 AM. One cabin bag each please." },
    { id: "cb-2", from: "IIITG Campus", to: "Guwahati Railway Station", day: 1, time: "17:00", seats: 6, taken: 3, fare: 900, host: "Meera N. (3rd Yr CSE)", note: "Booking a larger cab, so luggage is fine." },
    { id: "cb-3", from: "Guwahati Airport", to: "IIITG Campus", day: 2, time: "21:15", seats: 4, taken: 1, fare: 650, host: "Kunal R. (4th Yr ECE)", note: "Meeting outside the arrivals gate." },
    { id: "cb-4", from: "IIITG Campus", to: "GS Road", day: 3, time: "11:00", seats: 4, taken: 3, fare: 700, host: "Ananya D. (2nd Yr ECE)", note: "Shopping trip, coming back around 6 PM." },
    { id: "cb-5", from: "IIITG Campus", to: "Kamakhya Station", day: 5, time: "05:45", seats: 4, taken: 1, fare: 750, host: "Tanmay S. (1st Yr CSE)", note: "Early train. Leaving on time." }
  ];

  /* ---------- Contacts. National helplines are real; campus numbers are dummies. ---------- */
  D.contacts = [
    { group: "Emergency", name: "All emergencies", phone: "112", note: "Police, fire and ambulance", real: true },
    { group: "Emergency", name: "Ambulance", phone: "108", note: "Free medical emergency service", real: true },
    { group: "Emergency", name: "Women's helpline", phone: "181", note: "24 × 7 support", real: true },
    { group: "Emergency", name: "Campus security (main gate)", phone: "00000 00001", note: "24 × 7" },
    { group: "Health & wellbeing", name: "Tele MANAS", phone: "14416", note: "Free 24 × 7 mental health support", real: true },
    { group: "Health & wellbeing", name: "National anti-ragging helpline", phone: "1800-180-5522", note: "24 × 7, toll free", real: true },
    { group: "Health & wellbeing", name: "Campus health centre", phone: "00000 00002", note: "Doctor visits 5–7 PM, Mon to Sat" },
    { group: "Health & wellbeing", name: "Student counsellor", phone: "00000 00003", note: "By appointment, Academic Block" },
    { group: "Hostel & mess", name: "Boys hostel warden", phone: "00000 00004", note: "Hostel Office, 9 AM–6 PM" },
    { group: "Hostel & mess", name: "Girls hostel warden", phone: "00000 00005", note: "Hostel Office, 9 AM–6 PM" },
    { group: "Hostel & mess", name: "Mess manager", phone: "00000 00006", note: "During meal hours" },
    { group: "Hostel & mess", name: "Electrician and plumber", phone: "00000 00007", note: "Log an issue on the hostel page first" },
    { group: "Offices", name: "Academic section", phone: "00000 00008", note: "Registration, certificates, grade cards" },
    { group: "Offices", name: "Wi-Fi and IT support", phone: "00000 00009", note: "LAN, Wi-Fi and email accounts" },
    { group: "Offices", name: "Placement cell", phone: "00000 00010", note: "Drives, internships and resumes" },
    { group: "Offices", name: "Central library", phone: "00000 00011", note: "9 AM–11 PM on working days" }
  ];

  /* ---------- Mess: based on IIITDM Jabalpur Mess-1 menu (Sept 2024); snacks are made up ---------- */
  D.messMenu = {
    timings: {
      weekday: { Breakfast: ["07:30", "09:30"], Lunch: ["12:00", "14:30"], Snacks: ["17:00", "18:15"], Dinner: ["19:30", "21:30"] },
      weekend: { Breakfast: ["08:00", "10:00"], Lunch: ["12:30", "15:00"], Snacks: ["17:00", "18:15"], Dinner: ["19:30", "21:30"] }
    },
    common: "Bread, butter, jam, tea and milk at breakfast. Pickle, salad and lemon at lunch and dinner.",
    days: {
      Mon: { Breakfast: "Poha, Jalebi, Sev, Sprouts", Lunch: "Lauki Chana, Arhar Dal, Roti, Rice, Curd", Snacks: "Samosa, Green Chutney, Tea", Dinner: "Veg Kofta, Dal Makhani, Roti, Rice, Boondi" },
      Tue: { Breakfast: "Medu Vada, Sambhar, Coconut Chutney, Sprouts", Lunch: "Bhindi Fry, Arhar Dal Fry, Tomato Rice, Chapati, Boondi Raita", Snacks: "Veg Maggi, Coffee", Dinner: "Mix Veg, Masoor Dal, Jeera Rice, Chapati, Sooji Halwa" },
      Wed: { Breakfast: "Pav Bhaji, Onion, Sprouts", Lunch: "Sev Tamatar, Masoor Dal, Chapati, Rice, Papad, Curd", Snacks: "Bread Pakora, Tea", Dinner: "Paneer Do Pyaza, Sambhar, Chapati, Rice, Moong Dal Halwa" },
      Thu: { Breakfast: "Idli, Sambhar, Coconut Chutney, Sprouts", Lunch: "Chole Poori, Rasam, Rice, Boondi Raita", Snacks: "Veg Patties, Lemon Tea", Dinner: "Tawa Veg, Moong Dal Tadka, Rice, Chapati, Sevaiyan" },
      Fri: { Breakfast: "Veg Cutlet, Tomato Sauce, Sprouts", Lunch: "Turai Sabzi, Masoor Dal, Rice, Chapati, Papad, Curd", Snacks: "Aloo Tikki Chaat, Tea", Dinner: "Matar Paneer, Arhar Dal Tadka, Jeera Rice, Chapati, Fryums" },
      Sat: { Breakfast: "Masala Dosa, Sambhar, Coconut Chutney, Sprouts", Lunch: "Rajma, Aloo Matar, Rice, Plain Paratha, Papad, Curd", Snacks: "Pasta, Cold Coffee", Dinner: "Soya Aloo, Rasam, Rice, Chapati, Ice Cream" },
      Sun: { Breakfast: "Aloo Paratha, Curd, Green Chutney, Sprouts", Lunch: "Kadhi Pakoda, Chana Masala, Rice, Chapati, Fryums", Snacks: "French Fries, Coffee", Dinner: "Kadhai Paneer, Veg Dum Biryani, Chapati, Gulab Jamun, Raita" }
    }
  };
})();
