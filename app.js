let typed = new Typed(".typing", {
  strings: [
    "Software Engineer",
    "Passionate Developer",
    "Programmer",
    "AI Enthusiast",
    "Influencer"
  ],
  typeSpeed: 100,
  backSpeed: 50,
  backDelay: 1500,
  loop: true
});

// Mobile menu toggle
const menuIcon = document.querySelector('#menu-icon');
const navbarUl = document.querySelector('.navbar ul');
const navLinks = document.querySelectorAll('.navbar ul li a');

menuIcon.onclick = () => {
  navbarUl.classList.toggle('active');
  // Change icon between bars and X
  const icon = menuIcon.querySelector('i');
  if (navbarUl.classList.contains('active')) {
    icon.classList.replace('fa-bars', 'fa-xmark');
  } else {
    icon.classList.replace('fa-xmark', 'fa-bars');
  }
};

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.onclick = () => {
    navbarUl.classList.remove('active');
    const icon = menuIcon.querySelector('i');
    icon.classList.replace('fa-xmark', 'fa-bars');
  };
});

// Chatbot functionality
const chatbot = document.getElementById('chatbot');
const chatFab = document.getElementById('chat-fab');
const closeChat = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');
const chatMessages = document.getElementById('chat-messages');

if (chatFab) {
  chatFab.onclick = () => {
    chatbot.classList.add('active');
  };
}

const chatbotLink = document.getElementById('open-chatbot-link');
if (chatbotLink) {
  chatbotLink.onclick = (e) => {
    e.preventDefault();
    if (chatbot) chatbot.classList.add('active');
  };
}

if (closeChat) {
  closeChat.onclick = () => {
    chatbot.classList.remove('active');
  };
}

const addMessage = (text, sender) => {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message', sender);
  msgDiv.innerText = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

const botKnowledge = {
  about: "I am Debarshi Chatterjee, an Assistant System Engineer at TCS. I have a passion for AI and software development, and I'm always eager to learn and build impactful solutions.",
  skills_frontend: "In Frontend, my skills include HTML, CSS, JavaScript, TypeScript, Redux, Next.js, and Material UI.",
  skills_backend: "For Backend development, I use Node.js, Express.js, MySQL, MongoDB, and Firebase.",
  skills_programming: "My programming languages include Python, C++, Java, and C. I also specialize in Machine Learning and Artificial Intelligence.",
  skills_ai: "I am experienced with AI tools like ChatGPT, Gemini, Antigravity, Claude, Copilot, Grok, and Perplexity.",
  skills_general: "My overall skills include Frontend (Next.js, React), Backend (Node, DBs), Programming (Python, C++, Java), and AI/ML. You can see the full list in the Skills section!",
  experience_tcs: "Currently, I am an Assistant System Engineer at Tata Consultancy Services (TCS) since Oct 2026, contributing to large-scale enterprise solutions.",
  experience_infosys: "I worked as an AI Intern at Infosys Springboard (Jun-Aug 2026), where I developed and tested AI models.",
  experience_celebal: "I was a Data Science Intern at Celebal Technologies (Jun-Aug 2025), building data-driven solutions using Python and machine learning.",
  experience_general: "Currently, I am an Assistant System Engineer at TCS. Previously, I was an AI Intern at Infosys Springboard and a Data Science Intern at Celebal Technologies.",
  education_school: "I completed my Higher Secondary (2020-2022) with a 9.43 CGPA and Secondary Education (2019-2020) with an 8.06 CGPA from Subhaspally Bidyaniketan.",
  education_general: "I hold a B.Tech in Information Technology (2022-2026) from Asansol Engineering College with a 7.87 CGPA, specializing in AI & ML.",
  projects_ai: "My AI/ML projects include a Hybrid AI Car Driving Simulator, Clustering Customer Reviews, an AI Virtual Assistant, and DebBot (my custom AI Portfolio Assistant).",
  projects_web: "My web development projects include a Real Time Chat App, a Food Ordering Website (MERN stack), a 3D Chess Game using Three.js, and DebBot.",
  projects_general: "I've built several projects including a Hybrid AI Car Driving Simulator, an AI Virtual Assistant, a Real-Time Chat App, a 3D Chess Game, and DebBot. Check the Projects section for details!",
  contact: "You can reach me via email at debarshi.it.aec@gmail.com, use the contact form below, or connect with me on LinkedIn and Twitter.",
  resume: "You can view and download my complete resume by clicking the 'Check Resume' button in the About section at the top of the page.",
  identity: "I am DebBot, a custom rule-based NLP AI assistant built by Debarshi Chatterjee using Vanilla HTML, CSS, and ES6+ JavaScript. I serve as a high-performance vector retrieval-style router, querying a structured local portfolio knowledge base to guide users through his achievements!",
  fallback: "I'm not quite sure. Try asking me specifically about Debarshi's 'skills', 'experience', 'education', 'projects', or how to 'contact' him!"
};

const handleBotResponse = (userMsg) => {
  const msg = userMsg.toLowerCase();
  let response = botKnowledge.fallback;

  // Experience
  if (msg.includes('experience') || msg.includes('work') || msg.includes('job') || msg.includes('internship')) {
    if (msg.includes('tcs') || msg.includes('tata')) response = botKnowledge.experience_tcs;
    else if (msg.includes('infosys')) response = botKnowledge.experience_infosys;
    else if (msg.includes('celebal')) response = botKnowledge.experience_celebal;
    else response = botKnowledge.experience_general;
  }
  // Education
  else if (msg.includes('education') || msg.includes('college') || msg.includes('study') || msg.includes('degree') || msg.includes('b.tech') || msg.includes('university') || msg.includes('school')) {
    if (msg.includes('school') || msg.includes('secondary') || msg.includes('hs')) response = botKnowledge.education_school;
    else response = botKnowledge.education_general;
  }
  // Projects
  else if (msg.includes('project') || msg.includes('portfolio') || msg.includes('built') || msg.includes('made') || msg.includes('app ')) {
    if (msg.includes('ai') || msg.includes('ml') || msg.includes('machine learning') || msg.includes('driving') || msg.includes('assistant')) response = botKnowledge.projects_ai;
    else if (msg.includes('web') || msg.includes('chat') || msg.includes('food') || msg.includes('chess') || msg.includes('mern')) response = botKnowledge.projects_web;
    else response = botKnowledge.projects_general;
  }
  // Skills
  else if (msg.includes('skill') || msg.includes('tech') || msg.includes('stack')) {
    if (msg.includes('frontend') || msg.includes('front-end')) response = botKnowledge.skills_frontend;
    else if (msg.includes('backend') || msg.includes('back-end') || msg.includes('database')) response = botKnowledge.skills_backend;
    else if (msg.includes('programming') || msg.includes('language') || msg.includes('c++') || msg.includes('python') || msg.includes('java') || msg.includes(' c ')) response = botKnowledge.skills_programming;
    else if (msg.includes('ai tool') || msg.includes('chatgpt') || msg.includes('gemini') || msg.includes('claude')) response = botKnowledge.skills_ai;
    else response = botKnowledge.skills_general;
  }
  // Contact and Resume
  else if (msg.includes('contact') || msg.includes('reach') || msg.includes('email') || msg.includes('hire') || msg.includes('social')) {
    response = botKnowledge.contact;
  } else if (msg.includes('resume') || msg.includes('cv') || msg.includes('download')) {
    response = botKnowledge.resume;
  }
  // Identity and About
  else if (msg.includes('who are you') || msg.includes('your name') || msg.includes('identity') || msg.includes('debbot')) {
    response = botKnowledge.identity;
  } else if (msg.includes('about') || msg.includes('who is debarshi') || msg.includes('introduce') || msg.includes('yourself')) {
    response = botKnowledge.about;
  }
  // Greetings
  else if (msg.includes('hello') || msg.includes('hi ') || msg === 'hi' || msg.includes('hey')) {
    response = "Hi there! I am DebBot. Feel free to ask me anything about Debarshi's skills, experience, education, or projects!";
  }

  setTimeout(() => {
    addMessage(response, 'bot');
  }, 1000);
};

if (sendChat) {
  sendChat.onclick = () => {
    const text = chatInput.value.trim();
    if (text) {
      addMessage(text, 'user');
      chatInput.value = '';
      handleBotResponse(text);
    }
  };
}

if (chatInput) {
  chatInput.onkeypress = (e) => {
    if (e.key === 'Enter') {
      sendChat.click();
    }
  };
}

// Project Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0 && projectCards.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterTarget = btn.innerText.trim();

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterTarget === 'ALL') {
          card.style.display = ''; // Reset display to default from CSS
        } else if (filterTarget === 'Web Apps' && category === 'web') {
          card.style.display = '';
        } else if (filterTarget === 'AI/ML Projects' && category === 'ai') {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Contact Form Submission Handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);

    fetch("https://formsubmit.co/ajax/debarshi.it.aec@gmail.com", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => response.json())
      .then(data => {
        this.reset(); // clear the form
        window.location.hash = 'About'; // set URL hash to #About
        window.location.reload(); // refresh the page naturally
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        alert("Failed to send message. Please try again.");
      });
  });
}

// Award Interaction Logic
const yearBtns = document.querySelectorAll('.year-btn');
const awardTitle = document.getElementById('award-title');
const awardDesc = document.getElementById('award-desc');
const centerBtn = document.getElementById('center-btn');

// Modal Elements
const awardModal = document.getElementById('award-modal');
const modalClose = document.getElementById('modal-close');
const modalOverlay = document.getElementById('modal-overlay');

if (yearBtns.length > 0) {
  let activeBtn = yearBtns[0];

  yearBtns.forEach(btn => {
    // Hover effect for central text
    btn.addEventListener('mouseenter', () => {
      yearBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBtn = btn;

      const title = btn.getAttribute('data-title');
      const desc = btn.getAttribute('data-desc');

      awardTitle.style.opacity = '0';
      awardDesc.style.opacity = '0';

      setTimeout(() => {
        awardTitle.innerText = title;
        awardDesc.innerText = desc;
        awardTitle.style.opacity = '1';
        awardDesc.style.opacity = '1';
      }, 200);
    });

    // Click to open modal
    btn.addEventListener('click', () => {
      if (awardModal) openModal(btn);
    });
  });

  if (centerBtn) {
    centerBtn.addEventListener('click', () => {
      if (awardModal) openModal(activeBtn);
    });
  }

  function openModal(btn) {
    document.getElementById('modal-year').innerText = btn.getAttribute('data-year');
    document.getElementById('modal-title').innerText = btn.getAttribute('data-title');
    document.getElementById('modal-desc').innerText = btn.getAttribute('data-long-desc') || btn.getAttribute('data-desc');

    const imgSrc = btn.getAttribute('data-image');
    const modalImg = document.getElementById('modal-image');
    if (imgSrc && imgSrc !== '') {
      modalImg.src = imgSrc;
      modalImg.parentElement.style.display = 'block';
    } else {
      modalImg.parentElement.style.display = 'none';
    }

    const tags = btn.getAttribute('data-tags');
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';
    if (tags) {
      tags.split(',').forEach(tag => {
        const span = document.createElement('span');
        span.innerText = tag.trim();
        tagsContainer.appendChild(span);
      });
    }

    const highlights = btn.getAttribute('data-highlights');
    const highlightsContainer = document.getElementById('modal-highlights');
    highlightsContainer.innerHTML = '';
    if (highlights) {
      highlights.split('|').forEach(highlight => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="highlight-bullet" style="color: #4ade80;">▹</span> <span>${highlight.trim()}</span>`;
        highlightsContainer.appendChild(li);
      });
    }

    awardModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (modalClose && modalOverlay) {
    const closeModal = () => {
      awardModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    };
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
  }
}

// Sleek Light/Dark Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const themeToggleIcon = themeToggle ? themeToggle.querySelector('i') : null;

// Apply stored theme on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggleIcon) {
    themeToggleIcon.classList.replace('fa-moon', 'fa-sun');
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    let theme = 'dark';
    if (document.body.classList.contains('light-mode')) {
      theme = 'light';
      if (themeToggleIcon) {
        themeToggleIcon.classList.replace('fa-moon', 'fa-sun');
      }
    } else {
      if (themeToggleIcon) {
        themeToggleIcon.classList.replace('fa-sun', 'fa-moon');
      }
    }
    localStorage.setItem('theme', theme);
  });
}