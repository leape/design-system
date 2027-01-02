#!/usr/bin/env node
import { writeColors } from '../lib/write-colors.js';

const [input, output, ...rest] = process.argv.slice(2);

if (!input || !output || rest.length > 0) {
  console.error('Usage: ds-colors <colour file> <css file>');
  console.error('Example: ds-colors colors.config.js src/styles/colors.css');
  process.exitCode = 1;
} else {
  try {
    console.log(await writeColors(input, output));
  } catch (error) {
    console.error(`ds-colors: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}
