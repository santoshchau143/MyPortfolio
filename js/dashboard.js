// ======================================
// GET ADMIN TOKEN & BACKEND API
// ======================================

const token = localStorage.getItem("token");

const API_URL = "https://myportfolio-1-ugzr.onrender.com";

if (!token) {
  alert("Please login first!");
  window.location.href = "admin.html";
}

// ======================================
// LOAD CONTACT MESSAGES
// ======================================

async function loadMessages() {
  try {
    const response = await fetch(`${API_URL}/api/messages`, {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Unable to load messages.");

      if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "admin.html";
      }

      return;
    }

    const table = document.getElementById("tableBody");

    if (!table) return;

    table.innerHTML = "";

    if (!result.data || result.data.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="5">No messages found.</td>
        </tr>
      `;
      return;
    }

    result.data.forEach((msg) => {
      table.innerHTML += `
        <tr>
          <td>${msg.name}</td>
          <td>${msg.email}</td>
          <td>${msg.message}</td>

          <td>
            ${msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "N/A"}
          </td>

          <td>
            <button
              class="delete-btn"
              onclick="deleteMessage('${msg._id}')"
            >
              Delete
            </button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    console.error("Load Messages Error:", error);
  }
}

// ======================================
// DELETE CONTACT MESSAGE
// ======================================

async function deleteMessage(id) {
  if (!confirm("Delete this message?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/messages/${id}`, {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (response.ok) {
      alert("Message deleted successfully!");

      loadMessages();
    } else {
      alert(result.message || "Unable to delete message.");
    }
  } catch (error) {
    console.error("Delete Message Error:", error);
  }
}

// ======================================
// PROJECT FORM - ADD PROJECT
// ======================================

const projectForm = document.getElementById("projectForm");

if (projectForm) {
  projectForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const imageInput = document.getElementById("projectImage");

    const formData = new FormData();

    formData.append("title", document.getElementById("projectTitle").value);

    formData.append(
      "description",
      document.getElementById("projectDescription").value,
    );

    formData.append(
      "technologies",
      document.getElementById("projectTechnologies").value,
    );

    formData.append(
      "githubUrl",
      document.getElementById("projectGithub").value,
    );

    formData.append("liveUrl", document.getElementById("projectLive").value);

    if (imageInput && imageInput.files.length > 0) {
      formData.append("image", imageInput.files[0]);
    }

    try {
      const response = await fetch(`${API_URL}/api/projects`, {
        method: "POST",

        headers: {
          Authorization: `Bearer ${token}`,
        },

        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        alert("Project added successfully!");

        projectForm.reset();

        loadAdminProjects();
      } else {
        alert(result.message || "Unable to add project.");
      }
    } catch (error) {
      console.error("Add Project Error:", error);

      alert("Unable to add project.");
    }
  });
}

// ======================================
// LOAD PROJECTS
// ======================================

async function loadAdminProjects() {
  try {
    const response = await fetch(`${API_URL}/api/projects`);

    const result = await response.json();

    if (!response.ok) {
      console.error("Unable to load projects:", result.message);

      return;
    }

    const projectList = document.getElementById("adminProjectList");

    if (!projectList) return;

    projectList.innerHTML = "";

    if (!result.data || result.data.length === 0) {
      projectList.innerHTML = "<p>No projects added yet.</p>";

      return;
    }

    result.data.forEach((project) => {
      projectList.innerHTML += `

        <div class="admin-project-card">

          ${
            project.image
              ? `
                <img
                  src="${API_URL}/uploads/${project.image}"
                  alt="${project.title}"
                >
              `
              : ""
          }

          <div class="project-info">

            <h3>
              ${project.title}
            </h3>

            <p>
              ${project.description}
            </p>

            <p>
              <strong>Technologies:</strong>
              ${project.technologies || "N/A"}
            </p>

            <button
              class="delete-btn"
              onclick="deleteProject('${project._id}')"
            >
              Delete Project
            </button>

          </div>

        </div>
      `;
    });
  } catch (error) {
    console.error("Load Projects Error:", error);
  }
}

// ======================================
// DELETE PROJECT
// ======================================

async function deleteProject(id) {
  if (!confirm("Are you sure you want to delete this project?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (response.ok) {
      alert("Project deleted successfully!");

      loadAdminProjects();
    } else {
      alert(result.message || "Unable to delete project.");
    }
  } catch (error) {
    console.error("Delete Project Error:", error);
  }
}

// ======================================
// SKILL FORM - ADD SKILL
// ======================================

const skillForm = document.getElementById("skillForm");

if (skillForm) {
  skillForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const skillData = {
      name: document.getElementById("skillName").value.trim(),

      percentage: Number(document.getElementById("skillPercentage").value),

      iconClass: document.getElementById("skillIconClass").value.trim(),
    };

    try {
      const response = await fetch(`${API_URL}/api/skills`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(skillData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Skill added successfully!");

        skillForm.reset();

        loadAdminSkills();
      } else {
        alert(result.message || "Unable to add skill.");
      }
    } catch (error) {
      console.error("Add Skill Error:", error);

      alert("Unable to add skill.");
    }
  });
}

// ======================================
// LOAD ADMIN SKILLS
// ======================================

async function loadAdminSkills() {
  try {
    const response = await fetch(`${API_URL}/api/skills`);

    const result = await response.json();

    if (!response.ok) {
      console.error("Unable to load skills:", result.message);

      return;
    }

    const skillList = document.getElementById("adminSkillList");

    if (!skillList) return;

    skillList.innerHTML = "";

    if (!result.data || result.data.length === 0) {
      skillList.innerHTML = "<p>No dynamic skills added yet.</p>";

      return;
    }

    result.data.forEach((skill) => {
      skillList.innerHTML += `

        <div class="admin-skill-card">

          <i class="${skill.iconClass}"></i>

          <h3>
            ${skill.name}
          </h3>

          <p>
            ${skill.percentage}%
          </p>

          <button
            class="delete-btn"
            onclick="deleteSkill('${skill._id}')"
          >
            Delete Skill
          </button>

        </div>
      `;
    });
  } catch (error) {
    console.error("Load Skills Error:", error);
  }
}

// ======================================
// DELETE SKILL
// ======================================

async function deleteSkill(id) {
  if (!confirm("Are you sure you want to delete this skill?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/skills/${id}`, {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (response.ok) {
      alert("Skill deleted successfully!");

      loadAdminSkills();
    } else {
      alert(result.message || "Unable to delete skill.");
    }
  } catch (error) {
    console.error("Delete Skill Error:", error);
  }
}

// ======================================
// LOGOUT
// ======================================

const logoutButton = document.getElementById("logout");

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("token");

    window.location.href = "admin.html";
  });
}

// ======================================
// LOAD DASHBOARD DATA
// ======================================

loadMessages();

loadAdminProjects();

loadAdminSkills();
