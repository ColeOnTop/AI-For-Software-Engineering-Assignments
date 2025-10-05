// --- Login System ---
const loginSection = document.getElementById("loginSection");
const homeSection = document.getElementById("homeSection");
const courseDetails = document.getElementById("courseDetails");

const usernameInput = document.getElementById("username");
const loginBtn = document.getElementById("loginBtn");
const userDisplay = document.getElementById("userDisplay");
const logoutBtn = document.getElementById("logoutBtn");

loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (username === "") {
    alert("Please enter your name to continue.");
    return;
  }

  localStorage.setItem("loggedInUser", username);
  showHomePage(username);
});

function showHomePage(username) {
  userDisplay.textContent = username;
  loginSection.style.display = "none";
  homeSection.style.display = "block";
  loadCourses();
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  homeSection.style.display = "none";
  courseDetails.style.display = "none";
  loginSection.style.display = "block";
});

// Auto login if user already saved
window.onload = () => {
  const savedUser = localStorage.getItem("loggedInUser");
  if (savedUser) {
    showHomePage(savedUser);
  }
};

// --- Courses Data ---
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the structure of web pages using HTML.",
    lessons: [
      { title: "Introduction to HTML", content: "HTML (HyperText Markup Language) is used to structure content on the web." },
      { title: "Common Tags", content: "Headings, paragraphs, lists, links, and images make up the core of HTML." },
      { title: "HTML Forms", content: "Forms collect user input using <input>, <select>, and <textarea>." }
    ]
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your pages with CSS.",
    lessons: [
      { title: "Introduction to CSS", content: "CSS controls how HTML elements are displayed on screen." },
      { title: "Selectors", content: "Selectors target HTML elements: class (.example), id (#example), and element selectors." },
      { title: "Box Model", content: "Understand content, padding, border, and margin for layout control." }
    ]
  },
  {
    id: 3,
    title: "JavaScript Basics",
    description: "Add interactivity to your website.",
    lessons: [
      { title: "What is JavaScript?", content: "JavaScript makes web pages interactive." },
      { title: "Variables and Data Types", content: "Use var, let, and const for variables. Data types include strings, numbers, etc." },
      { title: "Functions", content: "Functions are reusable blocks of code that perform specific tasks." }
    ]
  }
];

const courseList = document.getElementById("courseList");
const courseTitle = document.getElementById("courseTitle");
const lessonList = document.getElementById("lessonList");
const completeBtn = document.getElementById("completeBtn");
const homeBtn = document.getElementById("homeBtn");

let currentCourse = null;
let completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];

function loadCourses() {
  courseList.innerHTML = "";
  courses.forEach(course => {
    const div = document.createElement("div");
    div.className = "course-card";
    div.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p class="status">${completedCourses.includes(course.id) ? "✅ Completed" : "⏳ In Progress"}</p>
    `;
    div.addEventListener("click", () => showCourseDetails(course));
    courseList.appendChild(div);
  });
}

function showCourseDetails(course) {
  currentCourse = course;
  courseTitle.textContent = course.title;
  lessonList.innerHTML = "";

  course.lessons.forEach(lesson => {
    const div = document.createElement("div");
    div.className = "lesson";
    div.innerHTML = `
      <h4>${lesson.title}</h4>
      <div class="content">${lesson.content}</div>
    `;
    lessonList.appendChild(div);
  });

  courseDetails.style.display = "block";
  homeSection.style.display = "none";
}

completeBtn.addEventListener("click", () => {
  if (currentCourse && !completedCourses.includes(currentCourse.id)) {
    completedCourses.push(currentCourse.id);
    localStorage.setItem("completedCourses", JSON.stringify(completedCourses));
    alert('${currentCourse.title} marked as completed!');
    showCourseDetails(currentCourse);
    loadCourses();
  }
});

homeBtn.addEventListener("click", () => {
  courseDetails.style.display = "none";
  homeSection.style.display = "block";
});