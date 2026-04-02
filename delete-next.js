const fs = require('fs');
const path = require('path');

function deleteFolder(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.rmSync(folderPath, { recursive: true, force: true });
    console.log('Deleted: ' + folderPath);
  } else {
    console.log('Not found: ' + folderPath);
  }
}

deleteFolder('d:/project/bacao/.next');