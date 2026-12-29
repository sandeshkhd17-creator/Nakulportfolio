const roles = ["Cybersecurity", "Web Development", "Programming"];
const roleElement = document.getElementById("changing-role");
let roleIndex = 0;
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.textContent = roles[roleIndex];
}, 2400);
