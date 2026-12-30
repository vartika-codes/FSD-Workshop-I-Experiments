const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

async function runFileCRUD() {
  try {
    // Create
    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf-8");
    console.log("File created.");

    // Read original content
    const originalContent = await fs.readFile(filePath, "utf-8");
    console.log("Original content:");
    console.log(originalContent.trim());

    // Update (Append)
    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf-8");

    // Read updated content
    const updatedContent = await fs.readFile(filePath, "utf-8");
    console.log("\nUpdated content:");
    console.log(updatedContent.trim());

    // Delete
    await fs.unlink(filePath);
    console.log("\nFile deleted.");
    console.log("Verification: notes.txt is no longer present after the program completes.");
  } catch (error) {
    console.error("File operation error:", error.message);
  }
}

runFileCRUD();
