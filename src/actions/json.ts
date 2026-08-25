import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function readJSON<T>(filepath: string): Promise<T[]> {
  try {
    const content = await readFile(filepath, "utf8");
    return JSON.parse(content) as T[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function saveJSON<T>(filepath: string, data: T | T[], append = false): Promise<void> {
  await mkdir(path.dirname(filepath), {
    recursive: true,
  });

  const values = Array.isArray(data) ? data : [data];
  const output = append ? [...(await readJSON<T>(filepath)), ...values] : values;
  await writeFile(filepath, JSON.stringify(output, null, 2), "utf8");
}
