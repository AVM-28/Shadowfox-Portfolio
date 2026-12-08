document.addEventListener("DOMContentLoaded", () => {
  const skillsGrid = document.getElementById("skillsGrid");
  const projectsGrid = document.getElementById("projectsGrid");

  skillsGrid.innerHTML = portfolioSkills.map(skill => `
    <div class="col-6 col-md-4 col-lg-3 reveal">
      <article class="glass skill-card">
        <div class="skill-icon"><i class="bi ${skill.icon}"></i></div>
        <div><h3>${skill.name}</h3><span>${skill.group}</span></div>
      </article>
    </div>`).join("");

  projectsGrid.innerHTML = portfolioProjects.map(project => `
    <div class="col-lg-6 reveal">
      <article class="glass project-card">
        <div class="project-visual project-${project.number}">
          <span class="project-number">${project.number} / 02</span>
          <div class="project-window">
            <div class="window-bar"><span></span><span></span><span></span></div>
            <div class="window-content">
              <div class="window-sidebar"><i></i><i></i><i></i><i></i></div>
              <div class="window-main"><div class="window-title"></div><div class="window-line"></div><div class="window-panels"><i></i><i></i><i></i></div><div class="window-line short"></div></div>
            </div>
          </div>
          <span class="visual-caption">${project.name}</span>
        </div>
        <div class="project-content">
          <span class="project-type">${project.type}</span>
          <h3>${project.name}</h3><p>${project.description}</p>
          <div class="project-tags">${project.stack.map(tag => `<span>${tag}</span>`).join("")}</div>
          ${project.link ? `<a class="text-link" href="${project.link}" target="_blank" rel="noopener">View project <i class="bi bi-arrow-up-right"></i></a>` : `<span class="project-note">${project.note} in js/data.js</span>`}
        </div>
      </article>
    </div>`).join("");

  document.getElementById("year").textContent = new Date().getFullYear();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
});