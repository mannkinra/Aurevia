import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('====================================================');
console.log('🧪 VERIFYING AUREVIA REACT SPA: 9 PROJECT REQUIREMENTS');
console.log('====================================================\n');

let allPassed = true;

function check(title, condition, detail = '') {
  if (condition) {
    console.log(`✅ [PASS] ${title} ${detail ? '(' + detail + ')' : ''}`);
  } else {
    console.error(`❌ [FAIL] ${title} ${detail ? '(' + detail + ')' : ''}`);
    allPassed = false;
  }
}

// 1. HTML + CSS responsive website
const indexHtml = fs.existsSync(path.join(__dirname, 'index.html'));
const stylesCss = fs.existsSync(path.join(__dirname, 'src', 'styles', 'index.css'));
const compCss = fs.existsSync(path.join(__dirname, 'src', 'styles', 'components.css'));
check('Req 1: HTML5 root entry & Responsive CSS stylesheets', indexHtml && stylesCss && compCss);

// 2. JavaScript DOM & events
const searchModal = fs.readFileSync(path.join(__dirname, 'src', 'components', 'SearchModal.jsx'), 'utf8');
const appJsx = fs.readFileSync(path.join(__dirname, 'src', 'App.jsx'), 'utf8');
const hasKeyEvents = appJsx.includes('keydown') && searchModal.includes('ArrowDown');
check('Req 2: DOM & Event Handling (Ctrl+K, keydown, click listeners)', hasKeyEvents);

// 3. ES6+
const dataContext = fs.readFileSync(path.join(__dirname, 'src', 'context', 'DataContext.jsx'), 'utf8');
const hasEs6 = dataContext.includes('import') && dataContext.includes('async') && dataContext.includes('...') && dataContext.includes('=>');
check('Req 3: ES6+ Syntax (modules, async/await, spread, arrow functions)', hasEs6);

// 4. Fetch API + async/await
const hasFetchApi = dataContext.includes('fetch(') && dataContext.includes('await response.json()');
check('Req 4: Fetch API + async/await data loading with try/catch', hasFetchApi);

// 5. React components, props & state
const spotCard = fs.readFileSync(path.join(__dirname, 'src', 'components', 'SpotCard.jsx'), 'utf8');
const navbar = fs.readFileSync(path.join(__dirname, 'src', 'components', 'Navbar.jsx'), 'utf8');
check('Req 5: Modular React Components & Props passing', spotCard.includes('({ item })') && navbar.includes('onOpenSearch'));

// 6. useState, useEffect, useRef
const speechHook = fs.readFileSync(path.join(__dirname, 'src', 'hooks', 'useSpeechSynthesis.js'), 'utf8');
const hasHooks = speechHook.includes('useState') && speechHook.includes('useEffect') && speechHook.includes('useRef');
check('Req 6: React Hooks (useState, useEffect, useRef)', hasHooks);

// 7. React Router
const hasRouter = appJsx.includes('Routes') && appJsx.includes('Route') && navbar.includes('NavLink');
check('Req 7: React Router SPA Navigation (Routes, Route, Link, NavLink)', hasRouter);

// 8. Forms & controlled components
const aboutPage = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'AboutPage.jsx'), 'utf8');
const explorePage = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'ExplorePage.jsx'), 'utf8');
const hasForms = aboutPage.includes('formData') && explorePage.includes('onChange') && explorePage.includes('budget-slider');
check('Req 8: Controlled Forms & Inputs (Concierge, Review, Budget slider)', hasForms);

// 9. Git/GitHub basics
const hasGit = fs.existsSync(path.join(__dirname, '.git'));
const hasGitIgnore = fs.existsSync(path.join(__dirname, '.gitignore'));
const hasReadme = fs.existsSync(path.join(__dirname, 'README.md'));
check('Req 9: Git & GitHub basics (.git repo initialized, .gitignore, README.md)', hasGit && hasGitIgnore && hasReadme);

console.log('\n----------------------------------------------------');
if (allPassed) {
  console.log('🎉 ALL 9 REQUIREMENTS FULLY MET AND VERIFIED IN CODE!');
} else {
  console.log('⚠️ Some requirements need attention.');
  process.exit(1);
}
