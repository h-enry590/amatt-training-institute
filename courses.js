const COURSES = [
  {
    id: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    category: "Security",
    instructor: "Adriana Burros",
    price: "GH₵ 300",
    image: "Images/cybersecurity-fundamentals.jpg",
    fallback: "Images/Bitmap (22).png",
    description:
      "Learn how to protect accounts, networks, and digital information from common online threats.",
    outcomes: [
      "understand common cyber threats",
      " apply strong password and access practices",
      " recognise phishing and social engineering",
      " protect personal and organisational data",
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics with Python",
    category: "Data",
    instructor: "Muhammed Isa",
    price: "GH₵ 380",
    image: "Images/data-analytics.jpg",
    fallback: "Images/Bitmap (23).png",
    description:
      "Turn raw data into clear charts and decisions using practical analysis methods and Python.",
    outcomes: [
      " clean and organise datasets",
      " create charts and dashboards",
      " summarise findings clearly",
      " use Python libraries for basic analysis",
    ],
  },
  {
    id: "python-programming",
    title: "Python Programming Essentials",
    category: "Programming",
    instructor: "Kwame Mensah",
    price: "GH₵ 350",
    image: "Images/python-programming.jpg",
    fallback: "Images/Bitmap (25).png",
    description:
      "Build a solid foundation in Python for problem solving, automation, and further technology study.",
    outcomes: [
      " write variables, conditions, and loops",
      " use functions and lists",
      " read and write simple files",
      " build small automation scripts",
    ],
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing Essentials",
    category: "Cloud",
    instructor: "Kelvin Andy Brown",
    price: "GH₵ 420",
    image: "Images/cloud-computing.jpg",
    fallback: "Images/Bitmap (24).png",
    description:
      "Understand how cloud services store data, run applications, and support modern organisations.",
    outcomes: [
      " explain core cloud service models",
      " understand virtual machines and storage",
      " recognise basic cloud security practices",
      " compare common cloud providers",
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence & Machine Learning",
    category: "AI & ML",
    instructor: "Stephanie Putrie",
    price: "GH₵ 480",
    image: "Images/artificial-intelligence.jpg",
    fallback: "Images/Bitmap (25).png",
    description:
      "Explore how intelligent systems learn from data and solve real world problems responsibly.",
    outcomes: [
      " describe core AI and machine learning ideas",
      " understand training and testing data",
      " recognise common model evaluation measures",
      " discuss ethical use of AI",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Essentials",
    category: "Design",
    instructor: "Muni Kellen",
    price: "GH₵ 320",
    image: "Images/ui-ux-design.jpg",
    fallback: "Images/Bitmap (19).png",
    description:
      "Design clear, user-friendly interfaces by combining research, wireframes, and prototyping.",
    outcomes: [
      " understand user-centred design",
      " create wireframes and layouts",
      " build simple interactive prototypes",
      " apply visual hierarchy and accessibility basics",
    ],
  },
  {
    id: "web-development",
    title: "Modern Web Development",
    category: "Development",
    instructor: "Noah M. Kwarteng",
    price: "GH₵ 420",
    image: "Images/web-development.jpg",
    fallback: "Images/Bitmap (20).png",
    description:
      "Build responsive, accessible websites with semantic HTML, modern CSS, and JavaScript.",
    outcomes: [
      " structure pages with semantic HTML",
      " style responsive layouts with CSS",
      " add interactivity with JavaScript",
      " publish a simple website online",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Fundamentals",
    category: "Marketing",
    instructor: "Akosua Frimpong",
    price: "GH₵ 250",
    image: "Images/digital-marketing.jpg",
    fallback: "Images/Bitmap (21).png",
    description:
      "Learn how to reach audiences online through content, social media, and basic campaign measurement.",
    outcomes: [
      " identify target audiences",
      " plan simple content and social campaigns",
      " understand search and email marketing basics",
      " read basic campaign performance metrics",
    ],
  },
  {
    id: "database-management",
    title: "Database Management",
    category: "Data",
    instructor: "Yaw Boateng",
    price: "GH₵ 350",
    image: "Images/database-management.jpg",
    fallback: "Images/Bitmap (23).png",
    description:
      "Learn how data is stored, queried, and protected in relational database systems.",
    outcomes: [
      " understand tables, keys, and relationships",
      " write basic queries",
      " design a simple database schema",
      " apply data integrity and backup principles",
    ],
  },
  {
    id: "project-management",
    title: "Project Management Essentials",
    category: "Business",
    instructor: "Samuel Nyarko",
    price: "GH₵ 350",
    image: "Images/project-management.jpg",
    fallback: "Images/Bitmap (21).png",
    description:
      "Plan, organise, and track projects from start to finish using practical team workflows.",
    outcomes: [
      " define project scope and milestones",
      " create a simple task schedule",
      " use Kanban and progress tracking",
      " communicate risks and progress clearly",
    ],
  },
];

const enrolledCourses = new Set();

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("change", () => {
    const open = menuToggle.checked;
    navMenu.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

const discoverAllBtn = document.getElementById("discover-all-btn");
const backToWelcomeBtn = document.getElementById("back-to-welcome");
const catalogView = document.getElementById("catalog-view");
const catalogGrid = document.getElementById("catalog-grid");

function renderCatalog() {
  if (!catalogGrid) return;
  catalogGrid.innerHTML = COURSES.map(
    (course) => `
      <article class="mini-card" data-course-id="${course.id}" tabindex="0" role="button" aria-label="View details for ${course.title}">
        <div class="mini-image">
          <img src="${course.image}" onerror="this.onerror=null;this.src='${course.fallback}';" alt="${course.title}" />
        </div>
        <div class="mini-body">
          <span class="mini-category">${course.category}</span>
          <h3 class="mini-title">${course.title}</h3>
          <p class="mini-instructor">${course.instructor}</p>
          <div class="mini-footer">
            <span class="mini-demo">Price</span>
            <span class="mini-price">${course.price}</span>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function showCatalogView() {
  if (!catalogView) return;
  catalogView.hidden = false;
  document.body.classList.add("view-browsing");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showWelcomeView() {
  if (!catalogView) return;
  document.body.classList.remove("view-browsing");
  catalogView.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateToSection(hash) {
  if (!hash || hash === "#catalog-view") return;
  const target = document.querySelector(hash);
  if (!target) return;
  document.body.classList.remove("view-browsing");
  if (catalogView) catalogView.hidden = true;
  if (menuToggle) {
    menuToggle.checked = false;
    navMenu?.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.querySelectorAll('.nav-links a[href^="#"], a.aside-btn[href^="#"], a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    if (!hash || !hash.startsWith("#")) return;
    if (hash === "#catalog-view") {
      event.preventDefault();
      history.replaceState(null, "", hash);
      showCatalogView();
      return;
    }
    if (hash === "#home") {
      if (document.body.classList.contains("view-browsing")) {
        event.preventDefault();
        history.replaceState(null, "", "#home");
        showWelcomeView();
      }
      return;
    }
    if (document.body.classList.contains("view-browsing")) {
      event.preventDefault();
      history.replaceState(null, "", hash);
      navigateToSection(hash);
    }
  });
});

if (discoverAllBtn) discoverAllBtn.addEventListener("click", showCatalogView);
if (backToWelcomeBtn) backToWelcomeBtn.addEventListener("click", showWelcomeView);

const modalOverlay = document.getElementById("course-modal");
const modalCloseBtn = document.getElementById("modal-close");
const enrollBtn = document.getElementById("enroll-btn");
const modalStatus = document.getElementById("modal-status");
let activeCourse = null;

function updateEnrollStatus() {
  if (!activeCourse || !enrollBtn || !modalStatus) return;
  if (enrolledCourses.has(activeCourse.id)) {
    enrollBtn.textContent = "Enrolled ✓";
    modalStatus.textContent =
      "Enrollment saved for this session only. No database is connected yet.";
  } else {
    enrollBtn.textContent = "Enroll Course";
    modalStatus.textContent = "";
  }
}

function openCourseModal(courseId) {
  activeCourse = COURSES.find((course) => course.id === courseId);
  if (!activeCourse || !modalOverlay) return;

  const modalImage = document.getElementById("modal-image");
  modalImage.onerror = () => {
    modalImage.onerror = null;
    modalImage.src = activeCourse.fallback;
  };
  modalImage.src = activeCourse.image;
  modalImage.alt = activeCourse.title;

  document.getElementById("modal-category").textContent = activeCourse.category;
  document.getElementById("modal-title").textContent = activeCourse.title;
  document.getElementById("modal-instructor").textContent =
    "Instructor: " + activeCourse.instructor;
  document.getElementById("modal-price").textContent =
    "Price: " + activeCourse.price;
  document.getElementById("modal-description").textContent =
    activeCourse.description;
  document.getElementById("modal-outcomes").innerHTML = activeCourse.outcomes
    .map((item) => `<li>${item}</li>`)
    .join("");

  updateEnrollStatus();
  modalOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeCourseModal() {
  if (!modalOverlay) return;
  modalOverlay.hidden = true;
  document.body.style.overflow = "";
  activeCourse = null;
}

if (catalogGrid) {
  catalogGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".mini-card");
    if (card) openCourseModal(card.dataset.courseId);
  });
  catalogGrid.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const card = event.target.closest(".mini-card");
      if (card) {
        event.preventDefault();
        openCourseModal(card.dataset.courseId);
      }
    }
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeCourseModal);

if (modalOverlay) {
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeCourseModal();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalOverlay && !modalOverlay.hidden) {
    closeCourseModal();
  }
});

if (enrollBtn) {
  enrollBtn.addEventListener("click", () => {
    if (!activeCourse) return;
    enrolledCourses.add(activeCourse.id);
    updateEnrollStatus();
  });
}

renderCatalog();
if (location.hash === "#catalog-view") {
  showCatalogView();
} else if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) {
    navigateToSection(location.hash);
  }
}
window.addEventListener("hashchange", () => {
  if (location.hash === "#catalog-view") {
    showCatalogView();
  } else if (location.hash) {
    navigateToSection(location.hash);
  } else {
    showWelcomeView();
  }
});
const EVENTS = [
  {
    id: "self-take-quizzes",
    title: "Self Take Quizzes",
    date: "30 July",
    time: "8:30 AM",
    location: "New York, USA",
    mode: "Online",
    venue: "Amanex Online Learning Platform",
    audience: "Students and learners seeking to evaluate their understanding.",
    image: "Images/self-take-quizzes.jpg",
    alt: "Learner completing an online quiz on a laptop",
    description:
      "Self Take Quizzes is an independent assessment activity designed to help learners evaluate their understanding of the topics they have studied. Participants can answer structured questions, identify areas where they need improvement, and strengthen their knowledge through self assessment.",
    benefits: [
      "Better understanding of current knowledge.",
      "Identification of learning gaps.",
      "Improved confidence.",
      "A practical way to evaluate learning progress.",
    ],
  },
  {
    id: "individual-development-sessions",
    title: "Individual Development Sessions",
    date: "12 August",
    time: "7:30 AM",
    location: "Moscow, Russia",
    mode: "Online",
    venue: "Amanex Virtual Development Session",
    audience:
      "Students, young professionals, and individuals interested in personal development.",
    image: "Images/individual-development-sessions.jpg",
    alt: "Personal development coaching session in an office",
    description:
      "Individual Development Sessions are personalized learning and growth sessions designed to help participants recognize their strengths, identify areas for improvement, and develop practical strategies for academic and professional development. These sessions encourage self-reflection, goal setting, personal improvement, and the development of skills that can support future opportunities.",
    benefits: [
      "Personalized development guidance.",
      "Better awareness of strengths and weaknesses.",
      "Improved goal-setting skills.",
      "Practical strategies for personal and professional growth.",
    ],
  },
  {
    id: "self-practice-projects",
    title: "Self Practice Projects",
    date: "4 August",
    time: "4:30 PM",
    location: "Rome, Italy",
    mode: "Online guided practical activity",
    venue: "Amanex Virtual Project Workspace",
    audience: "Students and learners seeking to improve their practical skills.",
    image: "Images/self-practice-projects.jpg",
    alt: "Learner working on a practical coding project",
    description:
      "Self Practice Projects is a practical learning activity that encourages participants to apply the knowledge and skills they have acquired through independent project work. Participants will work on practical tasks that strengthen their understanding, improve problem solving abilities, and help them build experience through hands on learning.",
    benefits: [
      "Practical experience.",
      "Improved problem solving skills.",
      "Greater confidence in applying knowledge.",
      "Opportunities to strengthen portfolios.",
    ],
  },
  {
    id: "group-studies-projects",
    title: "Group Studies and Group Projects",
    date: "29 August",
    time: "9:30 PM",
    location: "Los Angeles, USA",
    mode: "Online collaborative session",
    venue: "Amanex Virtual Collaboration Space",
    audience: "Students and learners interested in collaborative learning.",
    image: "Images/group-studies-projects.jpg",
    alt: "Learners collaborating around a table on a group project",
    description:
      "Group Studies & Group Projects is a collaborative learning activity that brings participants together to discuss topics, share ideas, solve problems, and work collectively on practical projects. The activity encourages teamwork, communication, knowledge sharing, and collaborative problem solving.",
    benefits: [
      "Improved teamwork skills.",
      "Better communication.",
      "Exposure to different perspectives.",
      "Collaborative project experience.",
      "Greater confidence in group problem solving.",
    ],
  },
  {
    id: "career-mentorship-circles",
    title: "Career Mentorship Circles",
    date: "10 September",
    time: "5:00 PM",
    location: "Accra, Ghana",
    mode: "In person and online (hybrid)",
    venue: "Amanex Learning Hub / Amanex Virtual Meeting Room",
    audience: "Students, early-career professionals, and learners planning their next career step.",
    image: "Images/career-mentorship-circles.jpg",
    alt: "Mentor guiding learners during a professional discussion",
    description:
      "Career Mentorship Circles is a guided conversation session where learners meet mentors and peers to discuss career goals, skill pathways, and practical next steps. Participants can ask questions, learn from real experiences, and leave with clearer direction for their learning and career journey.",
    benefits: [
      "Direct guidance from mentors and experienced professionals.",
      "Clearer career and learning direction.",
      "Practical advice for building confidence and opportunities.",
      "Supportive peer connections and accountability.",
    ],
  },
  {
    id: "portfolio-review-clinics",
    title: "Portfolio Review Clinics",
    date: "18 September",
    time: "3:00 PM",
    location: "London, UK",
    mode: "Online review session",
    venue: "Amanex Virtual Portfolio Clinic",
    audience: "Learners building projects, portfolios, or preparing for internships and entry level roles.",
    image: "Images/portfolio-review-clinics.jpg",
    alt: "Professionals reviewing work and project portfolios together",
    description:
      "Portfolio Review Clinics is a practical feedback session where participants present their projects and receive constructive guidance on how to improve them. The session helps learners refine their work, communicate their skills clearly, and prepare stronger portfolios for learning and career opportunities.",
    benefits: [
      "Actionable feedback on real projects and portfolios.",
      "Improved presentation of skills and achievements.",
      "Stronger confidence when sharing work with employers or clients.",
      "Clear next steps for improving project quality.",
    ],
  },
];

function initEvents() {
  const modal = document.getElementById("event-modal");
  const closeBtn = document.getElementById("event-modal-close");
  const image = document.getElementById("event-modal-image");
  const title = document.getElementById("event-modal-title");
  const date = document.getElementById("event-modal-date");
  const time = document.getElementById("event-modal-time");
  const location = document.getElementById("event-modal-location");
  const mode = document.getElementById("event-modal-mode");
  const venue = document.getElementById("event-modal-venue");
  const description = document.getElementById("event-modal-description");
  const benefits = document.getElementById("event-modal-benefits");
  const audience = document.getElementById("event-modal-audience");
  const registerBtn = document.getElementById("event-register-btn");
  const status = document.getElementById("event-modal-status");
  const cards = Array.from(document.querySelectorAll(".event-card[data-event-id]"));

  if (!modal || !closeBtn || cards.length === 0) {
    return;
  }

  let activeEvent = null;

  function openEventModal(event) {
    activeEvent = event;
    image.src = event.image;
    image.alt = event.alt;
    title.textContent = event.title;
    date.innerHTML = "<strong>Date:</strong> " + event.date;
    time.innerHTML = "<strong>Time:</strong> " + event.time;
    location.innerHTML = "<strong>Location:</strong> " + event.location;
    mode.innerHTML = "<strong>Mode:</strong> " + event.mode;
    venue.innerHTML = "<strong>Venue:</strong> " + event.venue;
    description.textContent = event.description;
    audience.innerHTML = "<strong>Target audience:</strong> " + event.audience;
    benefits.innerHTML = "";
    event.benefits.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      benefits.appendChild(li);
    });
    status.textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeEventModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const event = EVENTS.find((item) => item.id === card.dataset.eventId);
      if (event) {
        openEventModal(event);
      }
    });
  });

  closeBtn.addEventListener("click", closeEventModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeEventModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeEventModal();
    }
  });

  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      if (!activeEvent) return;
      status.textContent =
        "Registration interest noted for " +
        activeEvent.title +
        ". This is a Phase One preview only and was not saved to a real database.";
    });
  }
}

document.addEventListener("DOMContentLoaded", initEvents);
