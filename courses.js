const COURSES = {
  "figma-beginners": {
    title: "Figma for Beginners",
    category: "Design",
    instructor: "Selorm Morkete",
    rating: "4.9",
    price: "GH₵ 450",
    image: "Images/Bitmap (18).png",
    fallback: "Images/Bitmap (18).png",
    description:
      "Learn to turn ideas into polished interface designs using Figma. From frames and components to interactive prototypes, this course gives you a confident start in modern digital design.",
    outcomes: [
      "navigate the Figma workspace with ease",
      "build clean layouts with frames, grids, and auto layout",
      "reuse components and styles for consistent designs",
      "create and share clickable prototypes"
    ]
  },
  "ui-ux-design": {
    title: "UI/UX Design Essentials",
    category: "Design",
    instructor: "Muni Kellen",
    rating: "4.7",
    price: "GH₵ 320",
    image: "Images/Bitmap (19).png",
    fallback: "Images/Bitmap (19).png",
    description:
      "Create intuitive digital experiences by combining user research, wireframes, and prototyping. Learn to design products that look great and feel effortless to use.",
    outcomes: [
      "apply user-centred design thinking",
      "create wireframes and screen layouts",
      "build simple interactive prototypes",
      "use visual hierarchy and accessibility basics"
    ]
  },
  "web-development": {
    title: "Modern Web Development",
    category: "Development",
    instructor: "Noah M. Kwarteng",
    rating: "4.8",
    price: "GH₵ 420",
    image: "Images/Bitmap (20).png",
    fallback: "Images/Bitmap (20).png",
    description:
      "Build responsive, accessible websites from scratch with semantic HTML, modern CSS, and JavaScript, then publish your work online with confidence.",
    outcomes: [
      "structure pages with semantic HTML",
      "style responsive layouts with modern CSS",
      "add interactivity with JavaScript",
      "publish a finished website online"
    ]
  },
  "digital-business": {
    title: "Digital Business Skills",
    category: "Business",
    instructor: "Samuel Nyarko",
    rating: "4.5",
    price: "GH₵ 350",
    image: "Images/Bitmap (21).png",
    fallback: "Images/Bitmap (21).png",
    description:
      "Gain practical skills for today's workplace: planning projects, communicating clearly, working with digital tools, and making informed decisions in a modern organisation.",
    outcomes: [
      "organise tasks and project milestones",
      "communicate ideas clearly with teams",
      "use everyday digital productivity tools",
      "approach workplace problems with structure"
    ]
  },
  "cybersecurity-systems": {
    title: "Cybersecurity Fundamentals",
    category: "Security",
    instructor: "Adriana Burros",
    rating: "4.9",
    price: "GH₵ 300",
    image: "Images/Bitmap (22).png",
    fallback: "Images/Bitmap (22).png",
    description:
      "Learn how to protect accounts, networks, and digital information from common online threats through practical security habits and defensive thinking.",
    outcomes: [
      "recognise common cyber threats and attack patterns",
      "apply strong password and access practices",
      "spot phishing and social engineering attempts",
      "protect personal and organisational data"
    ]
  },
  "python-programming": {
    title: "Python Programming Essentials",
    category: "Programming",
    instructor: "Kwame Mensah",
    rating: "4.6",
    price: "GH₵ 480",
    image: "Images/Bitmap (25).png",
    fallback: "Images/Bitmap (25).png",
    description:
      "Build a solid foundation in Python for problem solving, automation, and further technology study through clear explanations and hands-on exercises.",
    outcomes: [
      "write variables, conditions, and loops",
      "organise code with functions and lists",
      "read and write simple files",
      "build small automation scripts"
    ]
  },
  "digital-marketing": {
    title: "Digital Marketing Fundamentals",
    category: "Marketing",
    instructor: "Akosua Frimpong",
    rating: "4.7",
    price: "GH₵ 250",
    image: "Images/Bitmap (21).png",
    fallback: "Images/Bitmap (21).png",
    description:
      "Learn how to reach audiences online through content, social media, and basic campaign measurement, and turn attention into meaningful growth.",
    outcomes: [
      "identify and understand target audiences",
      "plan simple content and social campaigns",
      "grasp search and email marketing basics",
      "read basic campaign performance metrics"
    ]
  },
  "database-management": {
    title: "Database Management",
    category: "Data",
    instructor: "Yaw Boateng",
    rating: "4.8",
    price: "GH₵ 350",
    image: "Images/Bitmap (23).png",
    fallback: "Images/Bitmap (23).png",
    description:
      "Discover how data is stored, queried, and protected in relational database systems, and learn to design databases that stay reliable as they grow.",
    outcomes: [
      "understand tables, keys, and relationships",
      "write basic queries to retrieve data",
      "design a simple database schema",
      "apply data integrity and backup principles"
    ]
  },
  "cybersecurity-networks": {
    title: "Cybersecurity Fundamentals",
    category: "Security",
    instructor: "Adriana Burros",
    rating: "4.9",
    price: "GH₵ 300",
    image: "Images/Bitmap (22).png",
    fallback: "Images/Bitmap (22).png",
    description:
      "Protect accounts, networks, and data with practical security fundamentals. Understand how threats spread and how to keep systems and people safe.",
    outcomes: [
      "identify risks to accounts and networks",
      "apply safe configuration and access habits",
      "recognise suspicious activity early",
      "follow practical data protection steps"
    ]
  },
  "data-analytics": {
    title: "Data Analytics with Python",
    category: "Data",
    instructor: "Muhammed Isa",
    rating: "4.7",
    price: "GH₵ 380",
    image: "Images/Bitmap (23).png",
    fallback: "Images/Bitmap (23).png",
    description:
      "Turn raw data into clear charts and confident decisions. Learn practical analysis steps and how to use Python libraries to explore and present data.",
    outcomes: [
      "clean and organise datasets",
      "create charts and simple dashboards",
      "summarise findings clearly",
      "use Python libraries for basic analysis"
    ]
  }
};

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });
}

const browseCoursesBtn = document.getElementById("browseCoursesBtn");
const coursesSection = document.getElementById("courses");
if (browseCoursesBtn && coursesSection) {
  browseCoursesBtn.addEventListener("click", function () {
    coursesSection.scrollIntoView({ behavior: "smooth" });
  });
}

const modal = document.getElementById("courseModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalInstructor = document.getElementById("modalInstructor");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalOutcomes = document.getElementById("modalOutcomes");
const modalEnroll = document.getElementById("modalEnroll");

function openCourseModal(course, imageSrc) {
  if (!modal || !course) return;

  modalImage.onerror = function () {
    modalImage.onerror = null;
    if (!modalImage.src.endsWith(course.fallback)) {
      modalImage.src = course.fallback;
    }
  };
  modalImage.src = imageSrc || course.image || course.fallback;
  modalImage.alt = course.title;

  modalCategory.textContent = course.category;
  modalTitle.textContent = course.title;
  modalRating.textContent = course.rating;
  modalInstructor.textContent = course.instructor;
  modalPrice.textContent = course.price;
  modalDescription.textContent = course.description;

  modalOutcomes.innerHTML = "";
  course.outcomes.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    modalOutcomes.appendChild(li);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (modalClose) modalClose.focus();
}

function closeCourseModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

const triggers = document.querySelectorAll(".course-trigger");
triggers.forEach(function (trigger) {
  function showDetails() {
    const course = COURSES[trigger.dataset.course];
    if (course) {
      openCourseModal(course, trigger.currentSrc || trigger.src);
    }
  }

  trigger.addEventListener("click", showDetails);
  trigger.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showDetails();
    }
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeCourseModal);
}

if (modal) {
  modal.addEventListener("click", function (event) {
    if (event.target === modal || event.target.hasAttribute("data-close-modal")) {
      closeCourseModal();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeCourseModal();
  }
});

if (modalEnroll) {
  modalEnroll.addEventListener("click", closeCourseModal);
}
