const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('Encyclopedia.md', 'utf8');

const ANIME_DATA = {
  title: "Chitose Is in the Ramune Bottle",
  originalTitle: "Chitose-kun wa Ramune Bin no Naka",
  overview: "The anime adapts Hiromu and raemz's light novel series about Saku Chitose, a socially adept 'top caste' high-schooler at Fujishi High and his equally prominent friend group, often called Team Chitose. The story focuses on Saku, several heroine classmates, and the shut-in student Kenta Yamazaki, whose return to school catalyzes much of the story.",
  themes: ["Normie vs Outsider", "Social Hierarchy", "Youth & Nostalgia", "Coming of Age"],
  characters: []
};

// Split by horizontal rules or character headers
const sections = content.split('## Character:');

sections.shift(); // Remove the overview section

sections.forEach(section => {
  const lines = section.trim().split('\n');
  const name = lines[0].trim();
  
  const char = {
    id: name.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, ''),
    name: name,
    imageFolder: name.split('(')[0].trim(),
    jpName: (section.match(/- \*\*Japanese Name:\*\*\s*(.+)/) || [])[1] || "",
    role: (section.match(/- \*\*Role in Anime:\*\*\s*(.+)/) || [])[1] || "",
    searchUrl: (section.match(/- \*\*Image_Search_URL:\*\*\s*(.+)/) || [])[1] || "",
    appearance: extractSection(section, 'Appearance'),
    personality: extractSection(section, 'Personality'),
    background: extractSection(section, 'Background'),
    relationships: extractRelationships(section),
    etymology: extractSection(section, 'Name Etymology'),
    trivia: extractTrivia(section),
    images: []
  };

  // Check filesystem for images
  const dir = path.join('Character_Images', char.imageFolder);
  if (fs.existsSync(dir)) {
    char.images = fs.readdirSync(dir)
      .filter(f => f.match(/\.(jpg|png|webp|jpeg)$/i))
      .filter(f => {
        const lower = f.toLowerCase();
        return !lower.includes('contents') && 
               !lower.includes('background') &&
               !lower.includes('toc') &&
               !lower.includes('cover');
      })
      .sort((a, b) => {
        // Prioritize 000001.jpg style names
        const aNum = a.match(/^(\d+)/);
        const bNum = b.match(/^(\d+)/);
        if (aNum && bNum) return parseInt(aNum[1]) - parseInt(bNum[1]);
        if (aNum) return -1;
        if (bNum) return 1;
        return a.localeCompare(b);
      });
  }

  ANIME_DATA.characters.push(char);
});

function extractSection(content, title) {
  const regex = new RegExp('### ' + title + '([\\s\\S]*?)(?=###|\\*\\*\\*|##|$)');
  const match = content.match(regex);
  return match ? match[1].trim() : "Not much information available.";
}

function extractRelationships(content) {
  const section = extractSection(content, 'Relationships');
  if (section === "Not much information available.") return [];
  
  const rels = [];
  const lines = section.split('\n');
  lines.forEach(line => {
    const match = line.match(/- \*\*(.+?):\*\*\s*(.+)/);
    if (match) {
      rels.push({ name: match[1], note: match[2] });
    }
  });
  return rels;
}

function extractTrivia(content) {
  const section = extractSection(content, 'Trivia');
  if (section === "Not much information available.") return [];
  return section.split('\n')
    .map(line => line.replace(/^- /, '').trim())
    .filter(line => line.length > 0);
}

fs.writeFileSync('data.js', 'const ANIME_DATA = ' + JSON.stringify(ANIME_DATA, null, 2) + ';');
console.log('Successfully generated data.js with ' + ANIME_DATA.characters.length + ' characters.');
