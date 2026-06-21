const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

code = code.replace(
  'import { Snowflake,  useState, useEffect, useRef } from "react";',
  'import { useState, useEffect, useRef } from "react";'
);

code = code.replace(
  'Palette, Globe',
  'Palette, Globe, Snowflake'
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
