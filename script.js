// Global variables
let currentFilter = "all";
let currentTeachers = [];
let editingTeacherId = null;
let deletingTeacherId = null;
let deletingNoteKey = null;
let deletingNoteTeacherId = null;
let deletingNoteKeys = null;

// Initialize application
document.addEventListener("DOMContentLoaded", function () {
  checkLoginStatus();
  loadTeachers();
  updateStats();
  setupEventListeners();
});

// Check login status and show admin features if logged in
function checkLoginStatus() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");

  // Remove any existing mode classes
  document.body.classList.remove("admin-mode", "teacher-logged-in");

  if (isLoggedIn && userRole === "admin") {
    document.getElementById("adminActions").style.display = "flex";
    // Show edit/delete buttons on teacher cards
    document.body.classList.add("admin-mode");
  } else if (isLoggedIn && userRole === "teacher") {
    // Show notes button for teachers
    document.body.classList.add("teacher-logged-in");
  }

  // Update login buttons based on status
  if (isLoggedIn) {
    const username = localStorage.getItem("username");
    const role = userRole === "admin" ? "Admin" : "Guru";
    document.querySelector(".header-actions").innerHTML = `
            <span style="color: white; margin-right: 1rem;">
                <i class="fas fa-user"></i> ${role}: ${username}
            </span>
            <button class="btn-login" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Logout
            </button>
        `;
  }
}

// Logout function
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userRole");
  localStorage.removeItem("username");
  window.location.reload();
}

// Setup event listeners
function setupEventListeners() {
  // Search input
  document.getElementById("searchInput").addEventListener("input", function () {
    searchTeachers();
  });

  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      currentFilter = this.dataset.filter;
      filterTeachers();
    });
  });

  // Teacher form submission
  document
    .getElementById("teacherForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      saveTeacher();
    });

  // Attendance form submission
  document
    .getElementById("attendanceForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      saveAttendanceNote();
    });

  // Photo preview
  document
    .getElementById("teacherPhoto")
    .addEventListener("change", function (e) {
      previewPhoto(e);
    });

  // Close modals when clicking outside
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", function (e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
  });
}

// Load and display teachers
async function loadTeachers() {
  try {
    const response = await fetch("/api/teachers");
    const result = await response.json();

    if (result.success) {
      currentTeachers = result.data;
      displayTeachers(currentTeachers);
    } else {
      console.error("Error loading teachers:", result.message);
      // Fallback to localStorage data
      currentTeachers = getTeachersData();
      displayTeachers(currentTeachers);
    }
  } catch (error) {
    console.error("Error fetching teachers:", error);
    // Fallback to localStorage data
    currentTeachers = getTeachersData();
    displayTeachers(currentTeachers);
  }
}

// Display teachers in grid
function displayTeachers(teachers) {
  const grid = document.getElementById("teachersGrid");
  const isAdmin = document.body.classList.contains("admin-mode");

  if (teachers.length === 0) {
    grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: rgba(255,255,255,0.7); padding: 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>Tidak ada guru yang ditemukan</p>
            </div>
        `;
    return;
  }

  grid.innerHTML = teachers
    .map((teacher) => {
      const initials = teacher.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2);
      const statusClass =
        teacher.status === "online"
          ? "online"
          : teacher.status === "teaching"
          ? "teaching"
          : "offline";
      const statusText =
        teacher.status === "online"
          ? "Online"
          : teacher.status === "teaching"
          ? "Mengajar"
          : "Offline";

      const todaySchedule = getTodaySchedule(teacher);
      const scheduleText =
        todaySchedule.length > 0
          ? `Hari ini: ${todaySchedule.length} jadwal`
          : "Tidak ada jadwal hari ini";

      const profilePhoto = teacher.profilePhoto
        ? `<img src="${teacher.profilePhoto}" alt="${teacher.name}" class="teacher-photo">`
        : `<div class="teacher-avatar">${initials}</div>`;

      const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
      const userRole = localStorage.getItem("userRole");
      const isTeacher = isLoggedIn && userRole === "teacher";
      const currentUserId = localStorage.getItem("userId");

      return `
            <div class="teacher-card" data-teacher-id="${teacher.id}">
                <div class="teacher-header">
                    ${profilePhoto}
                    <div class="teacher-info">
                        <h3>${teacher.name}</h3>
                        <p><i class="fas fa-map-marker-alt"></i> ${
                          teacher.location
                        }</p>
                    </div>
                </div>

                <div class="teacher-status">
                    <div class="status-indicator ${statusClass}"></div>
                    <span class="status-text">${statusText}</span>
                </div>

                <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-bottom: 1rem;">
                    <i class="fas fa-calendar"></i> ${scheduleText}
                </p>

                <div class="teacher-actions">
                    <button class="btn-action btn-detail" onclick="showTeacherDetail(${
                      teacher.id
                    })">
                        <i class="fas fa-info-circle"></i>
                        <span>Detail</span>
                    </button>
                    <button class="btn-action btn-whatsapp" onclick="contactWhatsApp('${
                      teacher.phone
                    }')">
                        <i class="fab fa-whatsapp"></i>
                        <span>WhatsApp</span>
                    </button>
                    ${
                      isTeacher && currentUserId == teacher.id
                        ? `
                        <button class="btn-action btn-notes" onclick="openNotesModal(${teacher.id}, false)">
                            <i class="fas fa-sticky-note"></i>
                            <span>Catatan Saya</span>
                        </button>
                    `
                        : isAdmin
                        ? `
                        <button class="btn-action btn-notes" onclick="openNotesModal(${teacher.id}, true)">
                            <i class="fas fa-sticky-note"></i>
                            <span>Lihat Catatan</span>
                        </button>
                    `
                        : ""
                    }
                    ${
                      isTeacher && currentUserId == teacher.id
                        ? `
                        <button class="btn-action btn-edit" onclick="editTeacher(${teacher.id})">
                            <i class="fas fa-user-edit"></i>
                            <span>Edit Profil</span>
                        </button>
                    `
                        : ""
                    }
                    ${
                      isAdmin
                        ? `
                        <button class="btn-action btn-edit" onclick="editTeacher(${teacher.id})">
                            <i class="fas fa-edit"></i>
                            <span>Edit</span>
                        </button>
                        <button class="btn-action btn-delete" onclick="deleteTeacher(${teacher.id})">
                            <i class="fas fa-trash"></i>
                            <span>Hapus</span>
                        </button>
                    `
                        : ""
                    }
                </div>
            </div>
        `;
    })
    .join("");
}

// Get today's schedule for a teacher
function getTodaySchedule(teacher) {
  if (!teacher.schedule) return [];

  const today = new Date();
  const dayNames = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ];
  const todayName = dayNames[today.getDay()];

  return teacher.schedule.filter((schedule) => schedule.day === todayName);
}

// Search teachers
function searchTeachers() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();

  if (query === "") {
    currentTeachers = teachers;
  } else {
    currentTeachers = teachers.filter(
      (teacher) =>
        teacher.name.toLowerCase().includes(query) ||
        teacher.location.toLowerCase().includes(query) ||
        (teacher.schedule &&
          teacher.schedule.some(
            (schedule) =>
              schedule.subject.toLowerCase().includes(query) ||
              schedule.room.toLowerCase().includes(query) ||
              schedule.class.toLowerCase().includes(query)
          ))
    );
  }

  filterTeachers();
}

// Filter teachers
function filterTeachers() {
  let filteredTeachers = currentTeachers;

  if (currentFilter !== "all") {
    if (currentFilter === "Tersedia Hari Ini") {
      filteredTeachers = currentTeachers.filter((teacher) => {
        const todaySchedule = getTodaySchedule(teacher);
        return todaySchedule.length > 0;
      });
    } else {
      filteredTeachers = currentTeachers.filter(
        (teacher) => teacher.location === currentFilter
      );
    }
  }

  displayTeachers(filteredTeachers);
}

// Update dashboard statistics
function updateStats() {
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();
  const onlineTeachers = teachers.filter((t) => t.status === "online").length;
  const teachingToday = teachers.filter(
    (t) => getTodaySchedule(t).length > 0
  ).length;

  // Calculate total classes from all schedules
  const allClasses = new Set();
  teachers.forEach((teacher) => {
    if (teacher.schedule) {
      teacher.schedule.forEach((schedule) => {
        allClasses.add(schedule.class);
      });
    }
  });

  document.getElementById("totalTeachers").textContent = teachers.length;
  document.getElementById("onlineTeachers").textContent = onlineTeachers;
  document.getElementById("teachingToday").textContent = teachingToday;
  document.getElementById("totalClasses").textContent = allClasses.size;
}

// Show teacher detail modal
function showTeacherDetail(teacherId) {
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();
  const teacher = teachers.find((t) => t.id === teacherId);

  if (!teacher) return;

  const initials = teacher.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2);
  const statusClass =
    teacher.status === "online"
      ? "online"
      : teacher.status === "teaching"
      ? "teaching"
      : "offline";
  const statusText =
    teacher.status === "online"
      ? "Online"
      : teacher.status === "teaching"
      ? "Mengajar"
      : "Offline";

  // Group schedule by day
  const scheduleByDay = {};
  if (teacher.schedule && Array.isArray(teacher.schedule)) {
    teacher.schedule.forEach((schedule) => {
      if (!scheduleByDay[schedule.day]) {
        scheduleByDay[schedule.day] = [];
      }
      scheduleByDay[schedule.day].push(schedule);
    });
  }

  let scheduleHtml = "";
  if (Object.keys(scheduleByDay).length > 0) {
    scheduleHtml = Object.keys(scheduleByDay)
      .map((day) => {
        const daySchedules = scheduleByDay[day];
        return `
              <div style="margin-bottom: 1.5rem;">
                  <h4 style="color: #667eea; margin-bottom: 0.75rem; border-bottom: 2px solid #e5e7eb; padding-bottom: 0.5rem;">
                      ${day}
                  </h4>
                  <div style="background: #f9fafb; padding: 1rem; border-radius: 8px;">
                      ${daySchedules
                        .map(
                          (schedule) => `
                          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                              <div>
                                  <strong>${schedule.time}</strong><br>
                                  <span style="color: #666;">${schedule.subject} - ${schedule.class}</span>
                              </div>
                              <div style="text-align: right;">
                                  <span style="background: #667eea; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem;">
                                      ${schedule.room}
                                  </span>
                              </div>
                          </div>
                      `
                        )
                        .join("")}
                  </div>
              </div>
          `;
      })
      .join("");
  } else {
    scheduleHtml = `
      <div style="text-align: center; padding: 2rem; color: #666; background: #f9fafb; border-radius: 8px;">
        <i class="fas fa-calendar-times" style="font-size: 2rem; margin-bottom: 1rem; color: #ccc;"></i>
        <p>Tidak ada jadwal mengajar</p>
      </div>
    `;
  }

  document.getElementById("modalTeacherName").textContent = teacher.name;
  document.getElementById("modalTeacherDetails").innerHTML = `
        <div class="teacher-detail-header">
            ${
              teacher.profilePhoto
                ? `<img src="${teacher.profilePhoto}" alt="${teacher.name}" class="teacher-detail-photo" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin-right: 1rem;">`
                : `<div class="teacher-detail-avatar">${initials}</div>`
            }
            <div class="teacher-detail-info">
                <h3>${teacher.name}</h3>
                <p><i class="fas fa-map-marker-alt"></i> ${teacher.location}</p>
                <p><i class="fas fa-phone"></i> ${teacher.phone}</p>
                <p><i class="fas fa-circle ${statusClass}"></i> ${statusText}</p>
            </div>
        </div>
        
        <div>
            <h4 style="margin-bottom: 1rem; color: #333;">
                <i class="fas fa-calendar-alt"></i> Jadwal Mengajar
            </h4>
            ${scheduleHtml}
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn-action btn-whatsapp" onclick="contactWhatsApp('${
              teacher.phone
            }')" style="width: 200px;">
                <i class="fab fa-whatsapp"></i> Hubungi via WhatsApp
            </button>
        </div>
    `;

  openModal("teacherModal");
}

// Contact via WhatsApp
function contactWhatsApp(phone) {
  const cleanPhone = phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}`;
  window.open(whatsappUrl, "_blank");
}

// Open modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

// Close modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("show");
  document.body.style.overflow = "auto";

  // Reset form if it's the teacher form modal
  if (modalId === "teacherFormModal") {
    resetTeacherForm();
  }
}

// Open add teacher modal
function openAddTeacherModal() {
  editingTeacherId = null;
  document.getElementById("formModalTitle").textContent = "Tambah Guru Baru";
  resetTeacherForm();
  addScheduleRow(); // Add one empty schedule row
  openModal("teacherFormModal");
}

// Edit teacher
function editTeacher(teacherId) {
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();
  const teacher = teachers.find((t) => t.id === teacherId);

  if (!teacher) return;

  editingTeacherId = teacherId;
  document.getElementById("formModalTitle").textContent = "Edit Data Guru";

  // Fill form with teacher data
  document.getElementById("teacherId").value = teacher.id;
  document.getElementById("teacherName").value = teacher.name;
  document.getElementById("teacherLocation").value = teacher.location;
  document.getElementById("teacherPhone").value = teacher.phone;

  // Show existing photo if available
  const preview = document.getElementById("previewImage");
  if (teacher.profilePhoto) {
    preview.src = teacher.profilePhoto;
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }

  // Clear existing schedule rows
  document.getElementById("scheduleContainer").innerHTML = "";

  // Add schedule rows with data
  teacher.schedule.forEach((schedule) => {
    addScheduleRow(schedule);
  });

  openModal("teacherFormModal");
}

// Delete teacher
function deleteTeacher(teacherId) {
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();
  const teacher = teachers.find((t) => t.id === teacherId);

  if (!teacher) return;

  deletingTeacherId = teacherId;
  document.getElementById("deleteTeacherName").textContent = teacher.name;
  openModal("deleteModal");
}

// Confirm delete teacher
async function confirmDeleteTeacher() {
  if (!deletingTeacherId) return;

  try {
    const response = await fetch(`/api/teachers/${deletingTeacherId}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (result.success) {
      showMessage(result.message, "success");
      await loadTeachers();
      updateStats();
    } else {
      showMessage(result.message || "Terjadi kesalahan", "error");
    }
  } catch (error) {
    console.error("Error deleting teacher:", error);
    showMessage("Terjadi kesalahan saat menghapus data", "error");
  }

  closeModal("deleteModal");
  deletingTeacherId = null;
}

// Reset teacher form
function resetTeacherForm() {
  document.getElementById("teacherForm").reset();
  document.getElementById("scheduleContainer").innerHTML = "";
  editingTeacherId = null;
}

// Add schedule row
function addScheduleRow(scheduleData = null) {
  const container = document.getElementById("scheduleContainer");
  const rowIndex = container.children.length;

  const row = document.createElement("div");
  row.className = "schedule-row";
  row.innerHTML = `
        <div>
            <label>Hari</label>
            <select name="scheduleDay[]" required>
                <option value="">Pilih Hari</option>
                <option value="Senin" ${
                  scheduleData?.day === "Senin" ? "selected" : ""
                }>Senin</option>
                <option value="Selasa" ${
                  scheduleData?.day === "Selasa" ? "selected" : ""
                }>Selasa</option>
                <option value="Rabu" ${
                  scheduleData?.day === "Rabu" ? "selected" : ""
                }>Rabu</option>
                <option value="Kamis" ${
                  scheduleData?.day === "Kamis" ? "selected" : ""
                }>Kamis</option>
                <option value="Jumat" ${
                  scheduleData?.day === "Jumat" ? "selected" : ""
                }>Jumat</option>
                <option value="Sabtu" ${
                  scheduleData?.day === "Sabtu" ? "selected" : ""
                }>Sabtu</option>
            </select>
        </div>
        <div>
            <label>Waktu</label>
            <input type="text" name="scheduleTime[]" placeholder="08.00 - 10.00" value="${
              scheduleData?.time || ""
            }" required>
        </div>
        <div>
            <label>Mata Pelajaran</label>
            <input type="text" name="scheduleSubject[]" placeholder="RPL" value="${
              scheduleData?.subject || ""
            }" required>
        </div>
        <div>
            <label>Ruang</label>
            <input type="text" name="scheduleRoom[]" placeholder="Q3" value="${
              scheduleData?.room || ""
            }" required>
        </div>
        <div>
            <label>Kelas</label>
            <input type="text" name="scheduleClass[]" placeholder="XI RPL 1" value="${
              scheduleData?.class || ""
            }" required>
        </div>
        <div>
            <button type="button" class="btn-remove-schedule" onclick="removeScheduleRow(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;

  container.appendChild(row);
}

// Remove schedule row
function removeScheduleRow(button) {
  button.closest(".schedule-row").remove();
}

// Save teacher
function saveTeacher() {
  const formData = new FormData(document.getElementById("teacherForm"));

  // Validate required fields
  const name = formData.get("name").trim();
  const location = formData.get("location");
  const phone = formData.get("phone").trim();

  if (!name || !location || !phone) {
    showMessage("Mohon lengkapi semua field yang wajib diisi!", "error");
    return;
  }

  // Validate phone number
  const phoneRegex = /^[\+]?[0-9]{10,15}$/;
  if (!phoneRegex.test(phone.replace(/\s|-/g, ""))) {
    showMessage("Format nomor telepon tidak valid!", "error");
    return;
  }

  // Prepare FormData for upload
  const uploadData = new FormData();
  uploadData.append("name", name);
  uploadData.append("location", location);
  uploadData.append("phone", phone);

  // Add username and password for new or editing teacher
  const username = name.toLowerCase().replace(/\s+/g, "");
  const password = "guru123"; // Default password
  uploadData.append("username", username);
  uploadData.append("password", password);

  // Add schedule as JSON string
  const days = formData.getAll("scheduleDay[]");
  const times = formData.getAll("scheduleTime[]");
  const subjects = formData.getAll("scheduleSubject[]");
  const rooms = formData.getAll("scheduleRoom[]");
  const classes = formData.getAll("scheduleClass[]");

  const schedule = [];
  for (let i = 0; i < days.length; i++) {
    if (days[i] && times[i] && subjects[i] && rooms[i] && classes[i]) {
      schedule.push({
        day: days[i],
        time: times[i].trim(),
        subject: subjects[i].trim(),
        room: rooms[i].trim(),
        class: classes[i].trim(),
      });
    }
  }
  uploadData.append("schedule", JSON.stringify(schedule));

  // Add photo file if exists and not deleted
  const photoFile = formData.get("photo");
  const deletePhoto =
    document.getElementById("deletePhotoBtn").dataset.deleted === "true";

  if (!deletePhoto && photoFile && photoFile.size > 0) {
    uploadData.append("profileImage", photoFile);
  } else if (deletePhoto) {
    // Indicate to backend to delete photo
    uploadData.append("deletePhoto", "true");
  }

  // Send data to backend
  if (editingTeacherId) {
    fetch(`/api/teachers/${editingTeacherId}`, {
      method: "PUT",
      body: uploadData,
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          showMessage(result.message, "success");
          loadTeachers();
          updateStats();
          closeModal("teacherFormModal");
          // Reset delete photo flag
          document.getElementById("deletePhotoBtn").dataset.deleted = "false";
        } else {
          showMessage(result.message || "Terjadi kesalahan", "error");
        }
      })
      .catch((error) => {
        console.error("Error saving teacher:", error);
        showMessage("Terjadi kesalahan saat menyimpan data", "error");
      });
  } else {
    fetch("/api/teachers", {
      method: "POST",
      body: uploadData,
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          showMessage(result.message, "success");
          loadTeachers();
          updateStats();
          closeModal("teacherFormModal");
          // Reset delete photo flag
          document.getElementById("deletePhotoBtn").dataset.deleted = "false";
        } else {
          showMessage(result.message || "Terjadi kesalahan", "error");
        }
      })
      .catch((error) => {
        console.error("Error saving teacher:", error);
        showMessage("Terjadi kesalahan saat menyimpan data", "error");
      });
  }
}

// Setup delete photo button event listener
document.addEventListener("DOMContentLoaded", () => {
  const deletePhotoBtn = document.getElementById("deletePhotoBtn");
  if (deletePhotoBtn) {
    deletePhotoBtn.dataset.deleted = "false";
    deletePhotoBtn.addEventListener("click", () => {
      deletePhotoBtn.dataset.deleted = "true";
      // Clear file input
      const photoInput = document.getElementById("teacherPhoto");
      photoInput.value = "";
      // Hide preview image
      const previewImage = document.getElementById("previewImage");
      previewImage.style.display = "none";
      showMessage("Foto profil akan dihapus saat menyimpan.", "info");
    });
  }
});

async function saveTeacherWithPhoto(name, location, phone, profilePhotoUrl) {
  const formData = new FormData(document.getElementById("teacherForm"));

  // Collect schedule data
  const days = formData.getAll("scheduleDay[]");
  const times = formData.getAll("scheduleTime[]");
  const subjects = formData.getAll("scheduleSubject[]");
  const rooms = formData.getAll("scheduleRoom[]");
  const classes = formData.getAll("scheduleClass[]");

  const schedule = [];
  for (let i = 0; i < days.length; i++) {
    if (days[i] && times[i] && subjects[i] && rooms[i] && classes[i]) {
      schedule.push({
        day: days[i],
        time: times[i].trim(),
        subject: subjects[i].trim(),
        room: rooms[i].trim(),
        class: classes[i].trim(),
      });
    }
  }

  // Generate username from name (lowercase, no spaces)
  const username = name.toLowerCase().replace(/\s+/g, "");
  const password = "guru123"; // Default password

  // Handle photo upload (if not already handled above)
  const photoFile = document.getElementById("teacherPhoto").files[0];
  if (photoFile && !profilePhotoUrl) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const profilePhotoUrl = e.target.result;
      saveTeacherWithPhotoData(
        name,
        username,
        password,
        location,
        phone,
        profilePhotoUrl,
        schedule
      );
    };
    reader.readAsDataURL(photoFile);
    return;
  } else {
    saveTeacherWithPhotoData(
      name,
      username,
      password,
      location,
      phone,
      profilePhotoUrl,
      schedule
    );
  }
}

async function saveTeacherWithPhotoData(
  name,
  username,
  password,
  location,
  phone,
  profilePhotoUrl,
  schedule
) {
  // Create JSON data with photo
  const teacherData = {
    name: name,
    username: username,
    password: password,
    location: location,
    phone: phone,
    profilePhoto: profilePhotoUrl,
    schedule: schedule,
  };

  try {
    let response;
    if (editingTeacherId) {
      // Update existing teacher
      response = await fetch(`/api/teachers/${editingTeacherId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacherData),
      });
    } else {
      // Add new teacher with JSON
      response = await fetch("/api/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacherData),
      });
    }

    const result = await response.json();

    if (result.success) {
      showMessage(result.message, "success");
      await loadTeachers();
      updateStats();
      closeModal("teacherFormModal");
    } else {
      showMessage(result.message || "Terjadi kesalahan", "error");
    }
  } catch (error) {
    console.error("Error saving teacher:", error);
    showMessage("Terjadi kesalahan saat menyimpan data", "error");
  }
}

// Show message
function showMessage(message, type = "info") {
  // Create message element
  const messageEl = document.createElement("div");
  messageEl.className = `message message-${type}`;
  messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
          type === "success"
            ? "#22c55e"
            : type === "error"
            ? "#ef4444"
            : "#3b82f6"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;

  messageEl.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-${
              type === "success"
                ? "check-circle"
                : type === "error"
                ? "exclamation-triangle"
                : "info-circle"
            }"></i>
            <span>${message}</span>
        </div>
    `;

  document.body.appendChild(messageEl);

  // Remove message after 3 seconds
  setTimeout(() => {
    messageEl.style.animation = "slideOutRight 0.3s ease forwards";
    setTimeout(() => {
      if (messageEl.parentNode) {
        messageEl.parentNode.removeChild(messageEl);
      }
    }, 300);
  }, 3000);
}

// Photo preview function
function previewPhoto(event) {
  const file = event.target.files[0];
  const preview = document.getElementById("previewImage");

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      preview.src = e.target.result;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  } else {
    preview.style.display = "none";
  }
}

// Check if current logged in teacher matches the teacher card
function isCurrentTeacher(teacherName) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");
  const loggedInTeacherName = localStorage.getItem("username");

  if (!isLoggedIn || userRole !== "teacher") return false;

  // Check if logged in teacher name matches this teacher card
  return loggedInTeacherName === teacherName;
}

// Open notes modal
function openNotesModal(teacherId, readOnly = false) {
  const teachers =
    currentTeachers.length > 0 ? currentTeachers : getTeachersData();
  const teacher = teachers.find((t) => t.id === teacherId);

  if (!teacher) return;

  // Validasi akses: pastikan teacher yang sedang login hanya bisa akses catatan mereka sendiri
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");
  const currentUserId = localStorage.getItem("userId");

  if (isLoggedIn && userRole === "teacher" && currentUserId != teacherId) {
    showMessage("Anda hanya bisa mengakses catatan Anda sendiri!", "error");
    return;
  }

  document.getElementById("noteTeacherId").value = teacherId;
  document.getElementById(
    "notesModalTitle"
  ).textContent = `Catatan Kehadiran - ${teacher.name}`;

  // Show/hide form based on user role and ownership
  const canAddNotes =
    isLoggedIn &&
    userRole === "teacher" &&
    currentUserId == teacherId &&
    !readOnly;
  const canViewNotes =
    isLoggedIn &&
    (userRole === "admin" ||
      (userRole === "teacher" && currentUserId == teacherId));

  const notesForm = document.querySelector(".notes-form");
  if (canAddNotes) {
    notesForm.style.display = "block";
    // Set today's date as default
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("noteDate").value = today;
  } else {
    notesForm.style.display = "none";
  }

  // Load notes history only if user has permission to view
  if (canViewNotes) {
    loadNotesHistory(teacherId);
  } else {
    document.getElementById("notesHistoryList").innerHTML =
      '<p style="color: #666; text-align: center; padding: 1rem;">Anda tidak memiliki akses untuk melihat catatan ini.</p>';
  }

  openModal("notesModal");
}

// Load notes history
function loadNotesHistory(teacherId) {
  const notes = getTeacherNotes(teacherId);
  const historyList = document.getElementById("notesHistoryList");

  const notesArray = Object.entries(notes).sort(
    (a, b) => new Date(b[1].timestamp) - new Date(a[1].timestamp)
  );

  if (notesArray.length === 0) {
    historyList.innerHTML =
      '<p style="color: #666; text-align: center; padding: 1rem;">Belum ada catatan kehadiran</p>';
    return;
  }

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");
  const canDeleteNotes =
    isLoggedIn && (userRole === "admin" || userRole === "teacher");

  historyList.innerHTML = notesArray
    .map(
      ([key, note]) => `
        <div class="note-item">
            <div class="note-header">
                <strong>${note.className}</strong>
                <span class="note-date">${formatDate(note.date)}</span>
                ${
                  canDeleteNotes
                    ? `<button class="btn-delete-note" onclick="confirmDeleteNote(${teacherId}, '${key}')"
                        title="Hapus Catatan">
                        <i class="fas fa-trash"></i>
                      </button>`
                    : ""
                }
            </div>
            <div class="note-content">${note.note.replace(/\n/g, "<br>")}</div>
            <div class="note-timestamp">Dibuat: ${formatDateTime(
              note.timestamp
            )}</div>
        </div>
    `
    )
    .join("");
}

// Confirm delete note
function confirmDeleteNote(teacherId, noteKey) {
  const notes = getTeacherNotes(teacherId);
  const note = notes[noteKey];

  if (!note) return;

  deletingNoteKey = noteKey;
  deletingNoteTeacherId = teacherId;

  document.getElementById("deleteNoteClass").textContent = note.className;
  document.getElementById("deleteNoteDate").textContent = formatDate(note.date);
  openModal("deleteNoteModal");
}

// Delete note
function deleteNote() {
  if (!deletingNoteKey || !deletingNoteTeacherId) return;

  // Validasi: pastikan teacher hanya bisa menghapus catatan mereka sendiri
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");
  const currentUserId = localStorage.getItem("userId");

  if (
    isLoggedIn &&
    userRole === "teacher" &&
    currentUserId != deletingNoteTeacherId
  ) {
    showMessage("Anda hanya bisa menghapus catatan Anda sendiri!", "error");
    closeModal("deleteNoteModal");
    deletingNoteKey = null;
    deletingNoteTeacherId = null;
    return;
  }

  const success = deleteAttendanceNote(deletingNoteTeacherId, deletingNoteKey);

  if (success) {
    showMessage("Catatan berhasil dihapus!", "success");
    loadNotesHistory(deletingNoteTeacherId);
  } else {
    showMessage("Gagal menghapus catatan!", "error");
  }

  closeModal("deleteNoteModal");
  deletingNoteKey = null;
  deletingNoteTeacherId = null;
}

// Toggle select all notes
function toggleSelectAll() {
  const selectAllCheckbox = document.getElementById("selectAllNotes");
  const noteCheckboxes = document.querySelectorAll(".note-checkbox");

  noteCheckboxes.forEach((checkbox) => {
    checkbox.checked = selectAllCheckbox.checked;
  });

  updateBulkDeleteButton();
}

// Update bulk delete button visibility
function updateBulkDeleteButton() {
  const selectedCheckboxes = document.querySelectorAll(
    ".note-checkbox:checked"
  );
  const bulkDeleteBtn = document.getElementById("bulkDeleteBtn");

  if (selectedCheckboxes.length > 0) {
    bulkDeleteBtn.style.display = "inline-block";
  } else {
    bulkDeleteBtn.style.display = "none";
  }
}

// Confirm bulk delete notes
function confirmBulkDeleteNotes(teacherId) {
  const selectedCheckboxes = document.querySelectorAll(
    ".note-checkbox:checked"
  );

  if (selectedCheckboxes.length === 0) return;

  const count = selectedCheckboxes.length;
  document.getElementById("deleteNoteClass").textContent = `${count} catatan`;
  document.getElementById("deleteNoteDate").textContent = "terpilih";

  // Store selected note keys for bulk deletion
  deletingNoteTeacherId = teacherId;
  deletingNoteKeys = Array.from(selectedCheckboxes).map((cb) => cb.value);

  openModal("deleteNoteModal");
}

// Delete multiple notes
function deleteMultipleNotes() {
  if (!deletingNoteKeys || !deletingNoteTeacherId) return;

  let successCount = 0;
  let failCount = 0;

  deletingNoteKeys.forEach((noteKey) => {
    const success = deleteAttendanceNote(deletingNoteTeacherId, noteKey);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  });

  if (successCount > 0) {
    showMessage(`${successCount} catatan berhasil dihapus!`, "success");
    loadNotesHistory(deletingNoteTeacherId);
  }

  if (failCount > 0) {
    showMessage(`${failCount} catatan gagal dihapus!`, "error");
  }

  closeModal("deleteNoteModal");
  deletingNoteKeys = null;
  deletingNoteTeacherId = null;
}

// Save attendance note
function saveAttendanceNote() {
  const formData = new FormData(document.getElementById("attendanceForm"));

  const teacherId = parseInt(formData.get("teacherId"));
  const date = formData.get("date");
  const className = formData.get("className");
  const note = formData.get("note").trim();

  if (!teacherId || !date || !className || !note) {
    showMessage("Mohon lengkapi semua field!", "error");
    return;
  }

  // Validasi: pastikan teacher hanya bisa menyimpan catatan untuk diri mereka sendiri
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");
  const currentUserId = localStorage.getItem("userId");

  if (isLoggedIn && userRole === "teacher" && currentUserId != teacherId) {
    showMessage(
      "Anda hanya bisa menyimpan catatan untuk diri Anda sendiri!",
      "error"
    );
    return;
  }

  addAttendanceNote(teacherId, date, className, note);

  // Reset form
  document.getElementById("attendanceForm").reset();
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("noteDate").value = today;

  // Reload history
  loadNotesHistory(teacherId);

  showMessage("Catatan kehadiran berhasil disimpan!", "success");
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Format datetime
function formatDateTime(dateTimeString) {
  const date = new Date(dateTimeString);
  return date.toLocaleString("id-ID");
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .admin-mode .teacher-card .teacher-actions {
        grid-template-columns: 1fr 1fr 1fr 1fr;
    }
    
    @media (max-width: 768px) {
        .admin-mode .teacher-card .teacher-actions {
            grid-template-columns: 1fr 1fr;
        }
        
        .schedule-row {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);
