import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLANET_LINE =
  "Jupiter is now 'HR': enormous, mostly gas, and every storm is somebody else's problem.";

const OUTPUT_DIRECTORY = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function prepareOutputDirectory(): void {
  mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
}

function checkPlanetLine(line: string): void {
  if (line.length < MIN_LENGTH) {
    throw new Error("entry text must not be empty");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `entry text exceeds ${MAX_LENGTH} characters: got ${line.length}`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
}

function savePlanetLine(): void {
  writeFileSync(OUTPUT_FILE, PLANET_LINE, "utf8");
}

function verifySavedLine(): void {
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== PLANET_LINE) {
    throw new Error("written entry text does not match the expected line");
  }
}

checkPlanetLine(PLANET_LINE);
prepareOutputDirectory();
savePlanetLine();
verifySavedLine();
