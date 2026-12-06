const projects = [
  {
    color: "blue",
    icon: "💻",
    title: "pharmacy Website",
    description: "A program for patients that allows them to order their medication online.",
    tags: ["HTML", "CSS"],
    highlight: "Responsive layout with flex and grid",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/portfolio",
  },
  {
    color: "purple",
    icon: "⛅",
    title: "Weather App",
    description: "A weather app layout built from a Figma design.",
    tags: ["HTML", "CSS"],
    highlight: "Media queries for tablet and phone",
    codeUrl: "https://github.com/",
    demoUrl: "https://example.com/weather",
  }
];
const grid=document.getElementById('projects');
const template=document.querySelector('#project-card');

projects.forEach(p =>{
  const card=template.content.cloneNode(true);
  card.querySelector('.banner').style.backgroundColor=p.color;
  card.querySelector('.icon').textContent=p.icon;
  card.querySelector('h3').textContent=p.title;
  card.querySelector('.description').textContent=p.description;

  const tagsDiv=card.querySelector('.tags')

  p.tags.forEach(t =>{
    const span=document.createElement('span');
    span.classList.add('tags');
    span.textContent=t;
    console.log(t,span);
    
    tagsDiv.append(span);
  })
  

  card.querySelector('.highlight').textContent=p.highlight;
  card.querySelector('.code').href=p.codeUrl;
  card.querySelector('.demo').href=p.demoUrl;






  grid.append(card);
})
