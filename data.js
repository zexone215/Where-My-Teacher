// Teacher data based on the provided PDF
const initialTeachersData = [
  {
    id: 1,
    name: "Hana Primadita",
    location: "Ruang Guru",
    phone: "+62 818-0787-7367",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "08.00 – 12.00",
        subject: "Mata Pelajaran",
        room: "B4",
        class: "XI RPL 4",
      },
      {
        day: "Senin",
        time: "15.00 – 15.50",
        subject: "Mata Pelajaran",
        room: "C3",
        class: "XI RPL 3",
      },
      {
        day: "Selasa",
        time: "09.40 – 12.00",
        subject: "Mata Pelajaran",
        room: "C3",
        class: "XI RPL 2",
      },
      {
        day: "Rabu",
        time: "13.00 – 15.50",
        subject: "Mata Pelajaran",
        room: "C3",
        class: "XI RPL 1",
      },
      {
        day: "Kamis",
        time: "07.30 – 11.20",
        subject: "Mata Pelajaran",
        room: "B4",
        class: "XI RPL 2",
      },
      {
        day: "Kamis",
        time: "13.00 – 14.25",
        subject: "Mata Pelajaran",
        room: "C3",
        class: "XI RPL 4",
      },
      {
        day: "Jumat",
        time: "08.00 – 11.15",
        subject: "Mata Pelajaran",
        room: "Q3",
        class: "XI RPL 3",
      },
      {
        day: "Jumat",
        time: "14.15 – 16.45",
        subject: "Mata Pelajaran",
        room: "B4",
        class: "XI RPL 1",
      },
    ],
  },
  {
    id: 2,
    name: "Vina Oktarina",
    location: "Bengkel RPL",
    phone: "+62 899-7002-371",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "08.00 - 15.00",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 2",
      },
      {
        day: "Selasa",
        time: "07.30 – 15.00",
        subject: "RPL",
        room: "Q1",
        class: "XI RPL 3",
      },
      {
        day: "Rabu",
        time: "13.00 – 15.50",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 4",
      },
      {
        day: "Kamis",
        time: "07.30 – 15.50",
        subject: "RPL",
        room: "Q1",
        class: "XI RPL 1",
      },
    ],
  },
  {
    id: 3,
    name: "Andri Setiawan",
    location: "Bengkel RPL",
    phone: "+62 859-5969-6995",
    status: "offline",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "08.00 - 15.50",
        subject: "RPL",
        room: "Q1",
        class: "XI RPL 1",
      },
      {
        day: "Selasa",
        time: "07.30 – 15.50",
        subject: "RPL",
        room: "B4",
        class: "XI RPL 4",
      },
      {
        day: "Rabu",
        time: "07.30 – 15.50",
        subject: "RPL",
        room: "B4",
        class: "XI RPL 3",
      },
      {
        day: "Jumat",
        time: "08.00 – 15.50",
        subject: "RPL",
        room: "C3",
        class: "XI RPL 2",
      },
    ],
  },
  {
    id: 4,
    name: "Muhabat",
    location: "Bengkel SIJA",
    phone: "+62 877-4170-4683",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "09.55 – 12.00",
        subject: "SIJA",
        room: "C3",
        class: "XI RPL 3",
      },
      {
        day: "Senin",
        time: "13.00– 15.10",
        subject: "SIJA",
        room: "B4",
        class: "XI RPL 4",
      },
      {
        day: "Selasa",
        time: "13.00 – 15.50",
        subject: "SIJA",
        room: "C3",
        class: "XI RPL 2",
      },
      {
        day: "Kamis",
        time: "11.20 – 13.45",
        subject: "SIJA",
        room: "B4",
        class: "XI RPL 2",
      },
      {
        day: "Kamis",
        time: "14.25 – 15.50",
        subject: "SIJA",
        room: "C3",
        class: "XI RPL 4",
      },
      {
        day: "Jumat",
        time: "08.00 – 14.15",
        subject: "SIJA",
        room: "B4",
        class: "XI RPL 1",
      },
      {
        day: "Jumat",
        time: "14.55 – 16.45",
        subject: "SIJA",
        room: "Q3",
        class: "XI RPL 3",
      },
    ],
  },
  {
    id: 5,
    name: "Lukman Faruk",
    location: "Bengkel RPL",
    phone: "+62 819-1118-2007",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Selasa",
        time: "07.30 - 15.50",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 1",
      },
      {
        day: "Rabu",
        time: "07.30 - 15.50",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 2",
      },
      {
        day: "Kamis",
        time: "07.30 - 15.50",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 3",
      },
      {
        day: "Jumat",
        time: "07.30 - 15.50",
        subject: "RPL",
        room: "Q3",
        class: "XI RPL 4",
      },
    ],
  },
  {
    id: 6,
    name: "Dini Adistiani",
    location: "Bengkel RPL",
    phone: "+62 859-2989-0499",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "08.00 - 09.15",
        subject: "KKA",
        room: "G3",
        class: "X RPL4",
      },
      {
        day: "Senin",
        time: "09.15-12.00",
        subject: "DPK",
        room: "G2",
        class: "X RPL1",
      },
      {
        day: "Senin",
        time: "13.00 - 14.25",
        subject: "DPK",
        room: "MS2",
        class: "X RPL1",
      },
      {
        day: "Rabu",
        time: "08.55 - 15.50",
        subject: "DPK",
        room: "G2",
        class: "X RPL3",
      },
      {
        day: "Kamis",
        time: "10.35 -12.00",
        subject: "DPK",
        room: "G3",
        class: "X RPL1",
      },
      {
        day: "Kamis",
        time: "13.00-15.50",
        subject: "DPK",
        room: "MS2",
        class: "X RPL 1",
      },
      {
        day: "Jumat",
        time: "08.00 - 10.50",
        subject: "DPK",
        room: "G2",
        class: "X RPL3",
      },
    ],
  },
  {
    id: 7,
    name: "Nasrudin",
    location: "Bengkel RPL",
    phone: "+62 812-1326-6250",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Selasa",
        time: "07.30 - 10.20",
        subject: "INF",
        room: "G2",
        class: "X RPL3",
      },
      {
        day: "Selasa",
        time: "13.00 - 15.50",
        subject: "INF",
        room: "LR",
        class: "X RPL 1",
      },
      {
        day: "Rabu",
        time: "07.30 - 10.20",
        subject: "INF",
        room: "MS5",
        class: "X RPL2",
      },
      {
        day: "Rabu",
        time: "11.20 - 15.50",
        subject: "INF",
        room: "MS 3",
        class: "X MT 1",
      },
      {
        day: "Kamis",
        time: "08.55 - 10.20",
        subject: "KKA",
        room: "G2",
        class: "X RPL3",
      },
      {
        day: "Jumat",
        time: "08.00 - 10.50",
        subject: "INF",
        room: "G3",
        class: "X RPL4",
      },
    ],
  },
  {
    id: 8,
    name: "Rita Yulia",
    location: "Bengkel RPL",
    phone: "+62 877-7404-3888",
    status: "online",
    profilePhoto: null,
    schedule: [
      {
        day: "Senin",
        time: "08.00 – 09.55",
        subject: "PEMWEB",
        room: "C3",
        class: "XI RPL3",
      },
      {
        day: "Senin",
        time: "10.45 – 14.25",
        subject: "DPK",
        room: "A5",
        class: "X RPL4",
      },
      {
        day: "Selasa",
        time: "07.30 – 9.40",
        subject: "PEMWEB",
        room: "C3",
        class: "XI RPL2",
      },
      {
        day: "Selasa",
        time: "10.35– 14.25",
        subject: "DPK",
        room: "A5",
        class: "X RPL4",
      },
      {
        day: "Rabu",
        time: "07.30 – 12.00",
        subject: "PEMWEB",
        room: "C3",
        class: "XI RPL1",
      },
      {
        day: "Rabu",
        time: "13.00 – 15.50",
        subject: "DPK",
        room: "A5",
        class: "X RPL4",
      },
      {
        day: "Kamis",
        time: "07.30 – 12.00",
        subject: "PEMWEB",
        room: "C3",
        class: "XI RPL4",
      },
      {
        day: "Kamis",
        time: "13.00 – 15.50",
        subject: "PEMWEB",
        room: "B4",
        class: "XI RPL2",
      },
      {
        day: "Jumat",
        time: "10.50 – 14.10",
        subject: "PEMWEB",
        room: "Q3",
        class: "XI RPL3",
      },
      {
        day: "Jumat",
        time: "14.10 – 15.10",
        subject: "KKA",
        room: "MS2",
        class: "X RPL2",
      },
    ],
  },
];

// Initialize localStorage with teacher data if not exists
function initializeData() {
  if (!localStorage.getItem("teachersData")) {
    localStorage.setItem("teachersData", JSON.stringify(initialTeachersData));
  }
}

// Get teachers data from localStorage
function getTeachersData() {
  const data = localStorage.getItem("teachersData");
  return data ? JSON.parse(data) : initialTeachersData;
}

// Save teachers data to localStorage
function saveTeachersData(data) {
  localStorage.setItem("teachersData", JSON.stringify(data));
}

// Get next available ID for new teacher
function getNextTeacherId() {
  const teachers = getTeachersData();
  const maxId = Math.max(...teachers.map((t) => t.id), 0);
  return maxId + 1;
}

// Attendance notes data management
function getAttendanceNotes() {
  const data = localStorage.getItem("attendanceNotes");
  return data ? JSON.parse(data) : {};
}

function saveAttendanceNotes(notes) {
  localStorage.setItem("attendanceNotes", JSON.stringify(notes));
}

function addAttendanceNote(teacherId, date, className, note) {
  const notes = getAttendanceNotes();
  const timestamp = new Date().getTime();
  const key = `${teacherId}_${date}_${className}_${timestamp}`;

  if (!notes[teacherId]) {
    notes[teacherId] = {};
  }

  notes[teacherId][key] = {
    date: date,
    className: className,
    note: note,
    timestamp: new Date().toISOString(),
  };

  saveAttendanceNotes(notes);
}

function getTeacherNotes(teacherId) {
  const notes = getAttendanceNotes();
  return notes[teacherId] || {};
}

function deleteAttendanceNote(teacherId, noteKey) {
  const notes = getAttendanceNotes();
  if (notes[teacherId] && notes[teacherId][noteKey]) {
    delete notes[teacherId][noteKey];
    saveAttendanceNotes(notes);
    return true;
  }
  return false;
}

// Initialize data when script loads
initializeData();
