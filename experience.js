const experience = [
  {
    color: "purple",
    icon: "ri-focus-2-line",
    title: "Currently Looking For",
    subtitle: "Junior Software Engineer / IT Support Specialist Position",
    date: "",
    location: "",
    list: [
      "Open to entry-level software engineering, frontend development, and IT support opportunities",
      "Interested in collaborative, innovation-driven teams and modern technology stacks",
      "Motivated to build reliable software solutions and support organizational IT infrastructure",
      "Eager to apply hands-on troubleshooting and development skills to real-world projects"
    ],
  },
  {
    color: "blue",
    icon: "ri-briefcase-line",
    title: "Directorate of Health Services",
    subtitle: "Information Technology Support Trainee",
    date: "June — August 2025",
    location: "South Al Batinah, Oman",
    list: [
      "Installed, configured, and maintained desktops, laptops, printers, and peripheral devices",
      "Deployed and upgraded software applications, operating systems, and antivirus solutions",
      "Supported daily business operations while ensuring system security and optimal performance"
    ],
  },
  {
    color: "blue",
    icon: "ri-briefcase-line",
    title: "Consumer Protection Authority",
    subtitle: "Information Technology Support Trainee",
    date: "August — September 2024",
    location: "Oman",
    list: [
      "Managed and resolved IT support tickets to ensure timely issue resolution and user satisfaction",
      "Performed routine hardware and software troubleshooting to maintain uninterrupted operations",
      "Assisted with daily help desk operations and technical documentation"
    ],
  }
];

const timeline = document.getElementById('experience');
const expTemplate = document.querySelector('#experience-card');

experience.forEach(exp => {
  const card = expTemplate.content.cloneNode(true);

  card.querySelector('.timeline-item').classList.add(`theme-${exp.color}`);
  card.querySelector('.subtitle-icon').className = exp.icon;
  card.querySelector('.exp-title').textContent = exp.title;
  card.querySelector('.subtitle-text').textContent = exp.subtitle;

  if (exp.date) {
    card.querySelector('.date-text').textContent = exp.date;
  } else {
    card.querySelector('.meta-date').remove();
  }

  if (exp.location) {
    card.querySelector('.location-text').textContent = exp.location;
  } else {
    card.querySelector('.meta-location').remove();
  }

  const listUl = card.querySelector('.exp-list');

  exp.list.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    listUl.append(li);
  });

  timeline.append(card);
});