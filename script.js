const users = [
  {
    fullName: "Aarav Mehta",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    profession: "UI/UX Designer",
    description:
      "Creative designer focusing on clean and intuitive user experiences with modern visual language.",
    tags: ["Design", "Figma", "Creativity", "Branding"]
  },
  {
    fullName: "Meenakshi Sharma",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    profession: "Digital Marketer",
    description:
      "Digital marketing expert specializing in social media strategy, performance ads, and brand storytelling.",
    tags: ["Marketing", "Meta Ads", "SEO", "Strategy"]
  },
  {
    fullName: "Rohan Kapoor",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    profession: "Full Stack Developer",
    description:
      "Full stack engineer building scalable applications with clean architecture and seamless UI.",
    tags: ["JavaScript", "React", "Node.js", "APIs"]
  },
  {
    fullName: "Simran Kaur",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    profession: "Content Writer",
    description:
      "Content specialist crafting high-impact blogs, scripts, and SEO-optimized storytelling content.",
    tags: ["Writing", "SEO", "Storytelling", "Editing"]
  },
  {
    fullName: "Kabir Singh",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    profession: "Photographer",
    description:
      "Professional photographer capturing lifestyle, portrait, and commercial visuals with depth and emotion.",
    tags: ["Photography", "Editing", "Lightroom", "Creative"]
  }
];

sum = " ";

users.forEach(function(elem){
    sum = sum + `<div class="card">
        <img src="${elem.image}">
        <h1>${elem.fullName}</h1>
        <h2>${elem.profession}</h2>
        <h3>${elem.description}</h3>
    </div>`
})
let main = document.querySelector("main");
main.innerHTML = sum;
