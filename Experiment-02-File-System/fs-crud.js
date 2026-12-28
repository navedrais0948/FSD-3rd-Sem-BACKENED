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

async function runFileSystemCRUD(targetDir = sandboxDir) {
  const originalFilePath = path.join(targetDir, "student-notes.txt");
  const renamedFilePath = path.join(targetDir, "updated-student-notes.txt");

  try {
    // Ensure the sandbox directory exists
    await fs.mkdir(targetDir, { recursive: true });
    console.log("Working directory:", targetDir);

    // 1. CREATE an empty file (using flag "w" opens/creates the file)
    const fileHandle = await fs.open(originalFilePath, "w");
    await fileHandle.close();
    console.log("\n[1. CREATE] Created empty file:", path.basename(originalFilePath));

    // 2. WRITE data to the file (replaces existing content)
    const initialData = "Name: Aarav Patel\nBranch: B.Tech CSE\nSemester: 3\n";
    await fs.writeFile(originalFilePath, initialData, "utf8");
    console.log("[2. WRITE] Wrote initial student data.");

    // 3. READ data from the file
    const firstRead = await fs.readFile(originalFilePath, "utf8");
    console.log("[3. READ] Current file content:\n" + firstRead.trim());

    // 4. APPEND data to the end of the file
    const extraData = "Course: Full Stack Development (MERN)\nStatus: Active\n";
    await fs.appendFile(originalFilePath, extraData, "utf8");
    console.log("\n[4. APPEND] Appended additional data.");

    // Read again to confirm the appended content
    const secondRead = await fs.readFile(originalFilePath, "utf8");
    console.log("[4. VERIFY] Content after append:\n" + secondRead.trim());

    // 5. RENAME the file
    await fs.rename(originalFilePath, renamedFilePath);
    console.log(
      `\n[5. RENAME] Renamed "${path.basename(originalFilePath)}" -> "${path.basename(renamedFilePath)}"`
    );

    // Confirm file exists under the new name
    const renamedRead = await fs.readFile(renamedFilePath, "utf8");
    console.log(`[5. VERIFY] Read ${renamedRead.length} characters from renamed file.`);

    // 6. DELETE the file
    await fs.unlink(renamedFilePath);
    console.log("[6. DELETE] Deleted file:", path.basename(renamedFilePath));

    console.log("\nAll File System CRUD operations completed successfully!");
  } catch (error) {
    console.error("File System operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    // Always remove the temporary sandbox directory (even if an earlier step threw)
    await fs.rm(targetDir, { recursive: true, force: true });
    console.log("[CLEANUP] Removed temporary sandbox directory.");
  }
}

if (require.main === module) {
  runFileSystemCRUD();
}

module.exports = { runFileSystemCRUD };
