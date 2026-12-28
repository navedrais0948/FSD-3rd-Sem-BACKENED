/**
 * Experiment 2: File System (fs) Module CRUD Operations
 *
 * Demonstrates all core file operations using Node.js `fs.promises`:
 * 1. Create a file
 * 2. Write data to the file
 * 3. Read data from the file
 * 4. Append data to the file
 * 5. Rename the file
 * 6. Delete the file
 *
 * All temporary files are created inside a local `sandbox/` folder next to
 * this script so the script works regardless of the current working directory.
 */

const fs = require("fs").promises;
const path = require("path");

const sandboxDir = path.join(__dirname, "sandbox");
const originalFile = path.join(sandboxDir, "student-notes.txt");
const renamedFile = path.join(sandboxDir, "updated-student-notes.txt");

async function runFileSystemCRUD() {
  try {
    // Ensure the sandbox directory exists
    await fs.mkdir(sandboxDir, { recursive: true });
    console.log("Working directory:", sandboxDir);

    // 1. CREATE an empty file (using flag "w" opens/creates the file)
    const fileHandle = await fs.open(originalFile, "w");
    await fileHandle.close();
    console.log("\n[1. CREATE] Created empty file:", path.basename(originalFile));

    // 2. WRITE data to the file (replaces existing content)
    const initialData = "Name: Aarav Patel\nBranch: B.Tech CSE\nSemester: 3\n";
    await fs.writeFile(originalFile, initialData, "utf8");
    console.log("[2. WRITE] Wrote initial student data.");

    // 3. READ data from the file
    const firstRead = await fs.readFile(originalFile, "utf8");
    console.log("[3. READ] Current file content:\n" + firstRead.trim());

    // 4. APPEND data to the end of the file
    const extraData = "Course: Full Stack Development (MERN)\nStatus: Active\n";
    await fs.appendFile(originalFile, extraData, "utf8");
    console.log("\n[4. APPEND] Appended additional data.");

    // Read again to confirm the appended content
    const secondRead = await fs.readFile(originalFile, "utf8");
    console.log("[4. VERIFY] Content after append:\n" + secondRead.trim());

    // 5. RENAME the file
    await fs.rename(originalFile, renamedFile);
    console.log(
      `\n[5. RENAME] Renamed "${path.basename(originalFile)}" -> "${path.basename(renamedFile)}"`
    );

    // Confirm file exists under the new name
    const renamedRead = await fs.readFile(renamedFile, "utf8");
    console.log(`[5. VERIFY] Read ${renamedRead.length} characters from renamed file.`);

    // 6. DELETE the file
    await fs.unlink(renamedFile);
    console.log("[6. DELETE] Deleted file:", path.basename(renamedFile));

    // Remove the temporary sandbox directory to keep the project folder clean
    await fs.rmdir(sandboxDir);
    console.log("[CLEANUP] Removed temporary sandbox directory.");

    console.log("\nAll File System CRUD operations completed successfully!");
  } catch (error) {
    console.error("File System operation failed:", error.message);
    process.exitCode = 1;
  }
}

runFileSystemCRUD();
