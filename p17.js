const projects = [
    {
        id: 1,
        title: "Personal Portfolio Website",
        category: "Web Development",
        technology: "HTML, CSS, JavaScript",
        status: "Completed",
        budget: 5000
    },
    {
        id: 2,
        title: "Student Management System",
        category: "Software",
        technology: "Java",
        status: "Completed",
        budget: 8000
    },
    {
        id: 3,
        title: "Weather Application",
        category: "Web Development",
        technology: "JavaScript, API",
        status: "Pending",
        budget: 4000
    },
    {
        id: 4,
        title: "Online Shopping Website",
        category: "Web Development",
        technology: "HTML, CSS, JavaScript",
        status: "Completed",
        budget: 10000
    },
    {
        id: 5,
        title: "Library Management System",
        category: "Software",
        technology: "Java, MySQL",
        status: "Pending",
        budget: 6000
    }
];
function displayProjects(data, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";
    data.forEach(function(project) {
        container.innerHTML += `
            <div class="card">
                <h3>${project.title}</h3>
                <p><b>Category:</b> ${project.category}</p>
                <p><b>Technology:</b> ${project.technology}</p>
                <p>
                    <b>Status:</b>
                    <span class="${project.status === 'Completed' ? 'completed' : 'pending'}">
                        ${project.status}
                    </span>
                </p>
                <p><b>Budget:</b> ₹${project.budget}</p>
            </div>
        `;
    });
}
displayProjects(projects, "allProjects");
const projectTitles = projects.map(function(project) {
    return project.title;
});
document.getElementById("projectTitles").innerHTML =
    `<div class="result">${projectTitles.join("<br>")}</div>`;
const completedProjects = projects.filter(function(project) {
    return project.status === "Completed";
});
displayProjects(completedProjects, "completedProjects");
const totalBudget = projects.reduce(function(total, project) {
    return total + project.budget;
}, 0);
document.getElementById("totalBudget").innerHTML =
    `<div class="result">Total Budget: ₹${totalBudget}</div>`;
let loopOutput = "";
for (let i = 0; i < projects.length; i++) {
    loopOutput += projects[i].title + "<br>";
}
document.getElementById("loopProjects").innerHTML =
    `<div class="result">${loopOutput}</div>`;
const newProject = {
    id: 6,
    title: "AI Chatbot",
    category: "Artificial Intelligence",
    technology: "Python",
    status: "Pending",
    budget: 12000
};
const updatedProjects = [...projects, newProject];
displayProjects(updatedProjects, "spreadProjects");
document.getElementById("originalArray").innerHTML =
    `<div class="result">
        Original Project Count: ${projects.length}<br>
        Updated Project Count: ${updatedProjects.length}<br>
        Original Array is Unchanged: ${projects.length === 5 ? "Yes" : "No"}
    </div>`;
console.log("Project Details:");
projects.forEach(function(project) {
    console.log(project.title, project.status);
});
console.log("Original Array:", projects);
console.log("Updated Array:", updatedProjects);
console.log("Project Titles:", projectTitles);
console.log("Completed Projects:", completedProjects);
console.log("Total Budget:", totalBudget);
