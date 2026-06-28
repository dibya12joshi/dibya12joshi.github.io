document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Theme Switcher Logic
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        enableLightMode();
    } else {
        enableDarkMode();
    }
    
    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('light-mode')) {
            enableDarkMode();
        } else {
            enableLightMode();
        }
    });
    
    function enableLightMode() {
        document.body.classList.add('light-mode');
        themeIcon.className = 'fa-solid fa-sun';
        localStorage.setItem('theme', 'light');
    }
    
    function enableDarkMode() {
        document.body.classList.remove('light-mode');
        themeIcon.className = 'fa-solid fa-moon';
        localStorage.setItem('theme', 'dark');
    }

    // ==========================================================================
    // Mobile Navigation Menu
    // ==========================================================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('show')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });
    
    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
            }
        });
    });

    // ==========================================================================
    // Typing Animation (Hero Subtitle)
    // ==========================================================================
    const typingTextSpan = document.querySelector('.typing-text');
    const words = ["Full-Stack Developer", "IT Engineering Student", "Problem Solver", "Agile Practitioner"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newWordDelay = 2000;
    let wordIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (charIndex < words[wordIndex].length) {
            typingTextSpan.textContent += words[wordIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            typingTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            wordIndex++;
            if (wordIndex >= words.length) wordIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }
    
    // Start typing animation
    setTimeout(type, newWordDelay);

    // ==========================================================================
    // Intersection Observer for Skill Progress Bars
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress');
    
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBars.forEach(bar => {
                    const widthValue = bar.style.width;
                    bar.style.width = '0%'; // Reset first
                    setTimeout(() => {
                        bar.style.width = widthValue; // Trigger transition
                    }, 50);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    // ==========================================================================
    // Interactive Terminal Simulator
    // ==========================================================================
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    
    const COMMANDS = {
        help: `Available commands:
  about       - Brief introduction about me
  education   - Show my academic background
  skills      - List programming languages & tools
  ojt         - Details of my On-the-Job Training
  contact     - Display methods to reach me
  theme       - Toggle portfolio theme (Light/Dark)
  clear       - Clear terminal history`,
        about: `Dibya Joshi - Full-Stack Developer & IT Engineering Student.
Enthusiastic developer who enjoys resolving algorithms in C/C++, building Python scripts, structuring Java logic, and writing front-end layouts in HTML/CSS/JS. Currently studying at Sagarmatha Engineering College (affiliated with Tribhuwan University).`,
        education: `Academic Profile:
  1. Bachelor in IT Engineering (Current)
     - Sagarmatha Engineering College (Tribhuwan University)
  2. Diploma in Information Technology
     - CTEVT Board`,
        skills: `Technical Skills:
  - Languages: C, C++, Python, Java, JavaScript
  - Web: HTML5, CSS3, Flexbox, CSS Grid, Express
  - Tools/Methodology: Jira Software, Git, GitHub, Agile Sprints`,
        ojt: `6-Month On-the-Job Training (OJT):
  - Collaborated with software developers in an Agile/Scrum team structure.
  - Used Jira to track user stories, log bugs, and complete sprint commits.
  - Built backend server logic using Python and front-end forms with HTML/CSS.`,
        contact: `Connect with me:
  - Email: diyankajoshi@gmail.com
  - Location: Kathmandu, Nepal
  - Socials: GitHub (github.com/dibya12joshi), LinkedIn (linkedin.com/in/dibya-joshi), Facebook (Dibya joshi), Instagram (divya_zoci)`
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const input = terminalInput.value.trim();
            const command = input.toLowerCase();
            terminalInput.value = '';
            
            // Print command line
            const commandLine = document.createElement('div');
            commandLine.className = 'terminal-prompt-line';
            commandLine.innerHTML = `<span class="terminal-prompt">guest@dibya-joshi:~$</span><span class="terminal-user-command">${escapeHtml(input)}</span>`;
            terminalOutput.appendChild(commandLine);
            
            if (command === '') {
                scrollToBottom();
                return;
            }
            
            const responseLine = document.createElement('div');
            responseLine.className = 'terminal-response-line';
            
            if (command === 'clear') {
                terminalOutput.innerHTML = '';
                scrollToBottom();
                return;
            } else if (command === 'theme') {
                themeToggleBtn.click();
                const currentTheme = document.body.classList.contains('light-mode') ? 'Light' : 'Dark';
                responseLine.textContent = `Theme toggled. Current setting: ${currentTheme} Mode`;
            } else if (COMMANDS[command]) {
                responseLine.textContent = COMMANDS[command];
            } else {
                responseLine.textContent = `Command not found: '${escapeHtml(command)}'. Type 'help' for available commands.`;
            }
            
            terminalOutput.appendChild(responseLine);
            scrollToBottom();
        }
    });

    function scrollToBottom() {
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
    
    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // ==========================================================================
    // Contact Form Mock Submit Handlers
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;
            
            // Disable button & show spinner state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending Message <i class="fa-solid fa-spinner animate-spin"></i>';
            
            // Simulate API request delay
            setTimeout(() => {
                const nameVal = document.getElementById('name').value;
                
                // Show success feedback
                formFeedback.textContent = `Thank you, ${nameVal}! Your message has been sent successfully.`;
                formFeedback.className = 'form-feedback-msg success';
                
                // Reset form
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formFeedback.className = 'form-feedback-msg hide';
                }, 5000);
            }, 1500);
        });
    }
});
