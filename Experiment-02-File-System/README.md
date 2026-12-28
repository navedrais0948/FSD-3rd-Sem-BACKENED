# Experiment 2: File System (`fs`) Module

## Aim
To perform complete file CRUD operations in Node.js using the built-in `fs` module (`fs.promises`): create, write, read, append, rename, and delete a file.

## Theory
The Node.js **`fs` (File System)** module provides APIs to interact with the operating system's file system. Using the promise-based interface (`require("fs").promises`) with `async`/`await` keeps file operations asynchronous (non-blocking) and easy to read:
- `fs.open(path, "w")` — creates/opens a file for writing.
- `fs.writeFile(path, data, encoding)` — writes data (replacing existing content).
- `fs.readFile(path, encoding)` — reads file content into a string or buffer.
- `fs.appendFile(path, data, encoding)` — appends content to the end of a file.
- `fs.rename(oldPath, newPath)` — renames or moves a file.
- `fs.unlink(path)` — deletes a file.

## Procedure
1. Open a terminal inside `Experiment-02-File-System/`.
2. Run the program (no external dependencies required):
   ```bash
   npm start
   # or
   node fs-crud.js
   ```
3. The script creates a temporary `sandbox/` folder using `path.join(__dirname, "sandbox")`, performs all six CRUD operations, verifies the content after append and rename, and cleans up the temporary directory.

## Code
- [fs-crud.js](./fs-crud.js) — Async CRUD workflow using `fs.promises` and `path`.

## Output (Verified on Node.js v24.13.1)
```text
Working directory: ...\Experiment-02-File-System\sandbox

[1. CREATE] Created empty file: student-notes.txt
[2. WRITE] Wrote initial student data.
[3. READ] Current file content:
Name: Aarav Patel
Branch: B.Tech CSE
Semester: 3

[4. APPEND] Appended additional data.
[4. VERIFY] Content after append:
Name: Aarav Patel
Branch: B.Tech CSE
Semester: 3
Course: Full Stack Development (MERN)
Status: Active

[5. RENAME] Renamed "student-notes.txt" -> "updated-student-notes.txt"
[5. VERIFY] Read 102 characters from renamed file.
[6. DELETE] Deleted file: updated-student-notes.txt
[CLEANUP] Removed temporary sandbox directory.

All File System CRUD operations completed successfully!
```

## Result
All file system CRUD operations (create, write, read, append, rename, and delete) completed successfully and cleaned up the temporary sandbox directory.
