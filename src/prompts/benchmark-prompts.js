// Benchmark Prompt Suite (Linux Research variant)
export const BENCHMARK_PROMPTS = {
  media_dashboard: {
    name: 'Media Dashboard',
    description: 'Full-featured media dashboard with UI and JS logic',
    prompt: `Create a complete media dashboard web application in a single HTML file.\nRequirements:\n- Display a grid of media items (images/videos) with thumbnails\n- Search/filter functionality for media items\n- Lightbox/modal view when clicking on media\n- Responsive design that works on mobile and desktop\n- Modern, clean UI with proper spacing and typography\n- Include sample data (at least 6 media items)\n- No external libraries or frameworks\n- All CSS and JavaScript must be inline\n- Use CSS Grid/Flexbox for layout\n- Include hover effects and smooth transitions\nFocus on both functionality and visual appeal.`,
    expectedFeatures: ['search', 'grid', 'modal', 'responsive', 'sample-data'],
  },
  game: {
    name: 'Browser Game',
    description: 'Simple interactive browser game (Snake)',
    prompt: `Create a complete Snake game in a single HTML file.\nRequirements:\n- Classic Snake gameplay mechanics\n- Score tracking and display\n- Game over detection and restart functionality\n- Keyboard controls (arrow keys)\n- Mobile-friendly touch controls (swipe or buttons)\n- Clean, retro-inspired visual design\n- Smooth animation and movement\n- No external libraries\n- All CSS and JavaScript inline\n- Include start/pause functionality\n- Add increasing difficulty (speed increases as score grows)\nFocus on polished gameplay and responsive controls.`,
    expectedFeatures: ['gameplay', 'scoring', 'controls', 'collision', 'responsive'],
  },
  blog: {
    name: 'Blog Page',
    description: 'Article page with focus on typography and layout',
    prompt: `Create a beautiful blog/article page in a single HTML file.\nRequirements:\n- Well-structured article with heading, subheadings, and paragraphs\n- Excellent typography (readable fonts, proper line-height, spacing)\n- Table of contents that links to sections\n- Reading progress indicator\n- Estimated reading time display\n- Responsive design optimized for reading\n- Dark/light mode toggle\n- Share buttons (visual only)\n- Author bio section\n- Related articles section\n- No external libraries\n- All CSS and JavaScript inline\n- Use semantic HTML (article, section, aside, etc.)\nFocus on readability, typography, and clean layout.`,
    expectedFeatures: ['typography', 'toc', 'progress', 'responsive', 'dark-mode'],
  },
  fashion: {
    name: 'Fashion Landing Page',
    description: 'Design-focused fashion brand landing page',
    prompt: `Create a stunning fashion brand landing page in a single HTML file.\nRequirements:\n- Bold, fashionable hero section with large imagery\n- Featured collection showcase\n- Product cards with hover effects\n- Newsletter signup form\n- Smooth scroll animations\n- Premium, high-end aesthetic\n- Responsive design (mobile-first approach)\n- Navigation menu (hamburger on mobile)\n- Footer with links and social icons\n- No external libraries\n- All CSS and JavaScript inline\n- Use modern CSS (custom properties, clamp, etc.)\n- Include placeholder images (use placehold.co or similar)\nFocus on visual impact, elegance, and brand feel.`,
    expectedFeatures: ['hero', 'showcase', 'animations', 'responsive', 'aesthetic'],
  },
  web_os: {
    name: 'Web OS Simulation',
    description: 'Desktop UI simulation with draggable windows',
    prompt: `Create a web-based OS desktop simulation in a single HTML file.\nRequirements:\n- Desktop background with icons\n- Draggable, resizable windows\n- Taskbar with start menu and clock\n- Multiple "applications" (Notepad, Calculator, Browser simulation)\n- Window controls (minimize, maximize, close)\n- Start menu with app list\n- System tray with clock\n- Z-index management (active window on top)\n- No external libraries\n- All CSS and JavaScript inline\n- Smooth animations for window actions\nFocus on interactivity and desktop-like experience.`,
    expectedFeatures: ['windows', 'draggable', 'taskbar', 'apps', 'interactive'],
  },
};

export function getAllPrompts() { return BENCHMARK_PROMPTS; }
export function getPrompt(id) { return BENCHMARK_PROMPTS[id] || null; }
export function getPromptIds() { return Object.keys(BENCHMARK_PROMPTS); }
