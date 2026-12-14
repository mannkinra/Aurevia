const fs = require('fs');
const path = require('path');

console.log('--- Verifying Aurevia Bathinda Web App ---');

// 1. Check data.json
try {
  const raw = fs.readFileSync(path.join(__dirname, 'data', 'data.json'), 'utf8');
  const data = JSON.parse(raw);
  console.log(`✅ data.json is valid!`);
  console.log(`   - Destinations: ${data.destinations.length}`);
  console.log(`   - Eateries: ${data.eateries.length}`);
  console.log(`   - Activities: ${data.activities.length}`);
  console.log(`   - Gallery: ${data.gallery.length}`);
  console.log(`   - FAQs: ${data.faqs.length}`);
} catch (e) {
  console.error('❌ Error parsing data.json:', e);
  process.exit(1);
}

// 2. Check HTML pages
const pages = ['index.html', 'explore.html', 'details.html', 'planner.html', 'favorites.html', 'about.html'];
pages.forEach(p => {
  if (fs.existsSync(path.join(__dirname, p))) {
    const content = fs.readFileSync(path.join(__dirname, p), 'utf8');
    console.log(`✅ ${p} exists (${content.length} bytes)`);
  } else {
    console.error(`❌ Missing ${p}`);
    process.exit(1);
  }
});

// 3. Check JS files
const jsFiles = ['data.js', 'components.js', 'app.js', 'explore.js', 'details.js', 'planner.js', 'favorites.js', 'about.js'];
jsFiles.forEach(f => {
  if (fs.existsSync(path.join(__dirname, 'js', f))) {
    const content = fs.readFileSync(path.join(__dirname, 'js', f), 'utf8');
    console.log(`✅ js/${f} exists (${content.length} bytes)`);
  } else {
    console.error(`❌ Missing js/${f}`);
    process.exit(1);
  }
});

// 4. Check CSS
if (fs.existsSync(path.join(__dirname, 'css', 'styles.css'))) {
  const css = fs.readFileSync(path.join(__dirname, 'css', 'styles.css'), 'utf8');
  console.log(`✅ css/styles.css exists (${css.length} bytes)`);
} else {
  console.error('❌ Missing styles.css');
  process.exit(1);
}

// 5. Check Assets / Images
const images = [
  'hero_bathinda_lake.jpg',
  'qila_mubarak.jpg',
  'rose_garden.jpg',
  'punjabi_dhaba.jpg',
  'damdama_sahib.jpg',
  'chetak_park.jpg',
  'dhodha_sweets.jpg',
  'bir_talab_zoo.jpg',
  'mittal_mall_bazaar.jpg'
];
images.forEach(img => {
  const imgPath = path.join(__dirname, 'assets', 'images', img);
  if (fs.existsSync(imgPath)) {
    const stats = fs.statSync(imgPath);
    console.log(`✅ assets/images/${img} (${(stats.size / 1024).toFixed(1)} KB)`);
  } else {
    console.error(`❌ Missing image: ${img}`);
    process.exit(1);
  }
});

console.log('\n✨ ALL INTEGRITY AND SYNTAX CHECKS PASSED PERFECTLY FOR AUREVIA!');

