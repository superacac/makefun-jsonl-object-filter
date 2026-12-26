const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputFilename = readdirSync(inputDirectory).find((name) => name.endsWith('.in'));
const id = inputFilename.slice(0, -3);
const input = readFileSync(join(inputDirectory, inputFilename), 'utf8');

const lines = input === '' ? [] : input.split('\n');
if (input.endsWith('\n')) {
  lines.pop();
}

const passingLines = [];
for (const line of lines) {
  if (line === '') {
    continue;
  }

  try {
    const value = JSON.parse(line);
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      passingLines.push(line);
    }
  } catch {
    // Malformed JSON contributes nothing to the output.
  }
}

const output = passingLines.length === 0 ? '' : passingLines.join('\n') + '\n';
writeFileSync(join(outputDirectory, `${id}.out`), output, 'utf8');
