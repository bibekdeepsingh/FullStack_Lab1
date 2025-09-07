window.addEventListener("DOMContentLoaded", () => {
    const directory = document.getElementById("employee-directory");
  
    // Loop through employees object
    for (const [department, names] of Object.entries(employees)) {
      // Create department container
      const section = document.createElement("div");
      section.classList.add("department");
  
      // Add department heading
      const heading = document.createElement("h4");
      heading.textContent = department;
      section.appendChild(heading);
  
      // Add employee list
      const list = document.createElement("ul");
      names.forEach(name => {
        const li = document.createElement("li");
        li.textContent = name;
        list.appendChild(li);
      });
      section.appendChild(list);
  
      // Append to main directory
      directory.appendChild(section);
    }
  
    // Footer year
    const year = new Date().getFullYear();
    document.getElementById("copyright").textContent =
      `© Pixell River Financial ${year}`;
  });
  