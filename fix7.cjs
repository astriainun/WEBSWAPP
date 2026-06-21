const fs = require('fs');
let s = fs.readFileSync('src/app/components/landing-page.tsx', 'utf8');

s = s.replace(
  'name={existingStudent?.nickname || existingStudent?.fullName || ""}',
  'name={existingStudent ? (existingStudent.nickname || existingStudent.fullName).replace(/^\\w/, c => c.toUpperCase()) : ""}'
);

s = s.replace(
  '${existingStudent.nickname || existingStudent.fullName}',
  '${(existingStudent.nickname || existingStudent.fullName).replace(/^\\w/, c => c.toUpperCase())}'
);
s = s.replace(
  '${existingStudent.nickname || existingStudent.fullName}',
  '${(existingStudent.nickname || existingStudent.fullName).replace(/^\\w/, c => c.toUpperCase())}'
);

fs.writeFileSync('src/app/components/landing-page.tsx', s);
