const ownerName = "Xavier Garcia";
let hasDownloadedResume = false;
let downloadCount = 0; 

document.addEventListener("DOMContentLoaded", function () {
  // Greeting
  const greetingElement = document.getElementById("greeting");
  if (greetingElement) {
    greetingElement.textContent =
      "Hello, my name is " + ownerName + "! Welcome to my portfolio!";
  } else {
    console.warn("No greeting element found.");
  }

  // Resume Download Button
  const downloadButton = document.getElementById("resume-btn");
  const downloadCountDisplay = document.getElementById("download-count");

  if (downloadButton) {
    downloadButton.addEventListener("click", function () {
      hasDownloadedResume = true;
      downloadCount++;
      alert("The resume has been downloaded successfully!");
      if (downloadCountDisplay) {
        downloadCountDisplay.textContent = `Resume downloaded ${downloadCount} time${downloadCount !== 1 ? "s" : ""}`;
      }
    });
  }

  // Skills Section
  const skillInput = document.getElementById("skillInput");
  const addSkillBtn = document.getElementById("addSkillBtn");
  const dynamicSkillList = document.getElementById("dynamicSkillList");

  if (skillInput && addSkillBtn && dynamicSkillList) {
    function addSkill() {
      const skill = skillInput.value.trim();
      if (skill === "") return;

      const col = document.createElement("div");
      col.classList.add("col");

      const card = document.createElement("div");
      card.classList.add("skill-card", "text-center", "py-3");
      card.textContent = skill;

      col.appendChild(card);
      dynamicSkillList.appendChild(col);

      skillInput.value = "";
    }

    addSkillBtn.addEventListener("click", addSkill);
    skillInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") addSkill();
    });
  }

  // Projects Section
  const projectList = document.getElementById("project-list");
  if (projectList) {
    const projects = [
      {
        title: "Gerrymandering Detection",
        description:
          "Utilized Python to calculate voting statistics and visualize results using Turtle Graphics.",
        deadline: "2025-10-30",
        image: "./gerrymandering.png.png",
      },
      {
        title: "DNA Analysis",
        description:
          "Used Python and math libraries to analyze DNA sequences and output protein data.",
        deadline: "2025-11-15",
        image: "./dna-output-text.png",
      },
      {
        title: "Portfolio Update",
        description:
          "Enhancing my personal portfolio with HTML, CSS, and JavaScript for interactivity.",
        deadline: "2025-12-01",
        image: "./Porfolio-upgrade.png"
      },
    ];

    const currentDate = new Date();

    projects.forEach((proj) => {
      const col = document.createElement("div");
      col.className = "col";

      const card = document.createElement("div");
      card.className = "card h-100 shadow-sm p-3 project-card";

      // Project image
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = proj.title;
      img.className = "card-img-top mb-3";

      // Text info
      const title = document.createElement("h5");
      title.className = "card-title";
      title.textContent = proj.title;

      const desc = document.createElement("p");
      desc.className = "card-text";
      desc.textContent = proj.description;

      const deadlineDate = new Date(proj.deadline);
      let statusText = "";

      if (deadlineDate > currentDate) {
        statusText = "Ongoing";
      } else if (deadlineDate < currentDate) {
        statusText = "Completed";
      } else {
        statusText = "Due Today!";
      }

      const deadline = document.createElement("p");
      deadline.innerHTML = `<strong>Deadline:</strong> ${proj.deadline}<br><strong>Status:</strong> ${statusText}`;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(deadline);
      col.appendChild(card);
      projectList.appendChild(col);
    });
  }

  // Education Table
  const expContainer = document.getElementById("experience-table");
  if (expContainer) {
    const experiences = [
      {
        role: "Network Engineer Intern",
        company: "Advanced Network Management",
        location: "Albuquerque, NM",
        duration: "June 2025 - July 2025",
        responsibilities: [
          "Performed infrastructure upgrades for the New Mexico State Department of Information Technology.",
          "Collaborated with senior engineers to troubleshoot network issues efficiently.",
        ],
      },
    ];

    const table = document.createElement("table");
    table.classList.add("table", "table-bordered", "table-striped", "text-center");

    const thead = document.createElement("thead");
    thead.classList.add("table-dark");
    thead.innerHTML = `
      <tr>
        <th>Job Title</th>
        <th>Company</th>
        <th>Location</th>
        <th>Duration</th>
        <th>Responsibilities</th>
      </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    experiences.forEach((exp) => {
      const tr = document.createElement("tr");
      const responsibilitiesHTML = `<ul>${exp.responsibilities
        .map((r) => `<li>${r}</li>`)
        .join("")}</ul>`;
      tr.innerHTML = `
        <td>${exp.role}</td>
        <td>${exp.company}</td>
        <td>${exp.location}</td>
        <td>${exp.duration}</td>
        <td>${responsibilitiesHTML}</td>
      `;
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    expContainer.appendChild(table);
  }

    // Education Table Section
  const eduContainer = document.getElementById("education-table");
  if (eduContainer) {
    const educationData = [
      {
        degree: "Bachelor of Science in Computer Science",
        school: "Northern Arizona University",
        location: "Flagstaff, AZ",
        duration: "Aug 2024 - May 2028",
        details: [
          "3.97 GPA",
          "Dean's List (Fall 2024, Spring 2025",
        ],
      },
      {
        degree: "High School Diploma",
        school: "Cibola High School",
        location: "Albuquerque, NM",
        duration: "Aug 2020 - May 2024",
        details: [
          "3.924 GPA",
        ],
      },
    ];

    const table = document.createElement("table");
    table.classList.add("table", "table-bordered", "table-striped", "text-center");

    const thead = document.createElement("thead");
    thead.classList.add("table-dark");
    thead.innerHTML = `
      <tr>
        <th>Degree / Certification</th>
        <th>Institution</th>
        <th>Location</th>
        <th>Duration</th>
        <th>Highlights</th>
      </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    educationData.forEach((edu) => {
      const tr = document.createElement("tr");
      const detailsHTML = `<ul>${edu.details.map((d) => `<li>${d}</li>`).join("")}</ul>`;
      tr.innerHTML = `
        <td>${edu.degree}</td>
        <td>${edu.school}</td>
        <td>${edu.location}</td>
        <td>${edu.duration}</td>
        <td>${detailsHTML}</td>
      `;
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    eduContainer.appendChild(table);
  }
 
}); 

