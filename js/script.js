// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// ==========================================
// HIRE ME BUTTON
// ==========================================

const hireButton = document.querySelector(".btn-hire");

if (hireButton) {
  hireButton.addEventListener("click", () => {
    window.location.href = "#contact";
  });
}

// ==========================================
// DOWNLOAD CV BUTTON
// ==========================================

const cvButton = document.querySelector(".btn-cv");

if (cvButton) {
  cvButton.addEventListener("click", () => {
    window.location.href = "SantoshCV.pdf";
  });
}

// ==========================================
// CONTACT FORM
// ==========================================

async function handleSubmit(event) {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("yourmessage").value,
  };

  try {
    const response = await fetch("http://localhost:5000/api/messages", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Message sent successfully!");

      // Clear contact form
      event.target.reset();
    } else {
      alert(result.message || "Unable to send message.");
    }
  } catch (error) {
    console.error("Message Error:", error);

    alert("Unable to connect to server.");
  }
}

// ==========================================
// LOAD SKILLS FROM DATABASE
// ==========================================

async function loadSkills() {
  try {
    const response = await fetch("http://localhost:5000/api/skills");

    const result = await response.json();

    if (!response.ok) {
      console.error("Unable to load skills:", result.message);

      return;
    }

    // Get Skills Container
    const container = document.getElementById("skillsContainer");

    if (!container) {
      console.error("Skills container not found!");

      return;
    }

    // IMPORTANT:Do not use container.innerHTML = "" because your existing static skills
    // are already inside the container.

    if (!result.data || !Array.isArray(result.data)) {
      console.error("Invalid skill data received");

      return;
    }

    // Add each MongoDB skill
    result.data.forEach((skill) => {
      const skillCard = document.createElement("div");

      skillCard.classList.add("skill-card");

      // Same UI as existing skill cards
      skillCard.innerHTML = `
        <i class="${skill.iconClass}"></i>
        <h3>
          ${skill.name}
        </h3>
        <p>
          ${skill.percentage}%
        </p>
      `;

      // Add after existing skills
      container.appendChild(skillCard);
    });
  } catch (error) {
    console.error("Skill loading error:", error);
  }
}

// ==========================================
// LOAD SKILLS WHEN PAGE OPENS
// ==========================================

loadSkills();

// ==========================================
// LOAD PROJECTS FROM DATABASE
// ==========================================

async function loadProjects() {
  try {
    const response = await fetch("http://localhost:5000/api/projects");

    const result = await response.json();

    if (!response.ok) {
      console.error("Unable to load projects:", result.message);

      return;
    }

    // Get project container

    const container = document.getElementById("projectContainer");

    if (!container) {
      console.error("Project container not found!");

      return;
    }

    // IMPORTANT:
    // We are NOT using container.innerHTML = ""; Because your 3 existing projects are already inside this container.
    // New projects from MongoDB will be added after existing projects.

    if (!result.data || !Array.isArray(result.data)) {
      console.error("Invalid project data received");

      return;
    }
    // Loop through MongoDB projects

    result.data.forEach((project) => {
      // ==================================
      // CREATE PROJECT CARD
      // ==================================

      const projectCard = document.createElement("div");

      projectCard.classList.add("project-card");

      // ==================================
      // PROJECT IMAGE
      // ==================================

      const imageUrl = project.image
        ? `http://localhost:5000/uploads/${project.image}`
        : "sample.png";

      // ==================================
      // PROJECT URL
      // ==================================
      // Priority:
      // 1. Live Demo URL
      // 2. GitHub URL
      // 3. #

      const projectUrl = project.liveUrl || project.githubUrl || "#";

      // ==================================
      // CREATE SAME UI AS EXISTING CARDS
      // ==================================

      projectCard.innerHTML = `

        <img src="${imageUrl}" alt="${project.title}"/>
        <div class="overlay">
          <h3> ${project.title} </h3>
          <p>${project.description}</p>
          ${project.technologies ? ` <p> ${project.technologies} </p>` : ""}

          <a href="${projectUrl}" target="_blank" class="btn">
            View Project
          </a>
        </div>
      `;

      // ==================================
      // ADD PROJECT TO PORTFOLIO
      // ==================================

      container.appendChild(projectCard);
    });
  } catch (error) {
    console.error("Project loading error:", error);
  }
}

// ==========================================
// LOAD PROJECTS WHEN PAGE OPENS
// ==========================================

loadProjects();

async function handleSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneNumberInput = document.getElementById("number");
  const messageInput = document.getElementById("yourmessage");

  console.log("Name:", nameInput);
  console.log("Email:", emailInput);
  console.log("Phone:", phoneNumberInput);
  console.log("Message:", messageInput);

  if (!nameInput || !emailInput || !phoneNumberInput || !messageInput) {
    console.error("Contact form input IDs do not match script.js");
    return;
  }

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    number: phoneNumberInput.value.trim(),
    message: messageInput.value.trim(),
  };

  try {
    const response = await fetch("http://localhost:5000/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Message sent successfully!");
      event.target.reset();
    } else {
      alert(result.message || "Unable to send message.");
    }
  } catch (error) {
    console.error("Message Error:", error);
    alert("Unable to connect to server.");
  }
}
