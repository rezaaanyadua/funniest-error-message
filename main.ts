// Funniest Error Message for Real Life Wins (make.fun).
//
// This program writes one error message to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The message is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the message would fail the gate (empty, or over 180 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: the vanishing laundry sock, told as a deadpan system error.
// Everyone has opened the dryer to find one sock missing; the joke lands
// because the dryer is framed as a service that kept the other sock as its
// fee, and the punchline sits at the very end of the sentence.
const SENTENCE =
    'Error 404: matching sock not found — the dryer returned one sock and kept the other as a service fee.';

const MAX_CHARS = 180;

// The bounty judges one line: a newline inside the sentence would split
// the error message in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'funniest-error-message: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'funniest-error-message: the sentence is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// sentence above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'funniest-error-message: read-back mismatch: entry.txt does not match the sentence\n',
    );
    process.exit(1);
}
process.stdout.write(
    'funniest-error-message: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
