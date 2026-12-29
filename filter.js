const filter = document.querySelector(".project-filters");
const projects = document.querySelectorAll(".project-card");
const count = document.querySelector("#filter-count");

function updateprojects() {
  const ticked = [...filter.querySelectorAll("input:checked")].map(
    (input) => input.value,
  );
  let shown = 0;

  projects.forEach((project) => {
    const match =
      ticked.leanght === 0 || ticked.includes(project.dataset.category);
    project.hidden = !match;
    if (match) shown++;
  });

  count.textContent = "Showing ${shown} of ${projects.length} projects";
}

filter.addEventListener("change", updateProjects);
updateProjects();
