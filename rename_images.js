
const fs = require('fs');
const path = require('path');

const baseDir = '/Users/devs/Documents/GitHub/Arslan/zeeshanPortfolio/public/assets/images/flutter-projects';

const projects = [
  { dir: 'Fec-school', prefix: 'fec-school' },
  { dir: 'BHAI CHARA PIC', prefix: 'bhai-chara' },
  { dir: 'Spot-Brighton-SS', prefix: 'spot-brighton' },
  { dir: 'United proposal', prefix: 'united-proposal' },
  { dir: 'kAMINO SS/Kamino SS', prefix: 'kamino' },
  { dir: ' soccer_source ss', prefix: 'soccer-source' }
];

projects.forEach(project => {
  const dirPath = path.join(baseDir, project.dir);

  if (!fs.existsSync(dirPath)) {
    console.log(`Directory not found: ${dirPath}`);
    return;
  }

  const files = fs.readdirSync(dirPath).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  });

  // Sort files to ensure deterministic order (optional but good)
  files.sort();

  console.log(`\nProcessing ${project.dir}...`);

  files.forEach((file, index) => {
    const ext = path.extname(file);
    const newName = `${project.prefix}${index + 1}${ext}`;
    const oldPath = path.join(dirPath, file);
    const newPath = path.join(dirPath, newName);

    if (oldPath !== newPath) {
      fs.renameSync(oldPath, newPath);
      console.log(`Renamed: ${file} -> ${newName}`);
    } else {
      console.log(`Skipped: ${file} (already named correctly)`);
    }
  });
});
