const XLSX = require("xlsx");
const Problem = require("../models/Problem");
const { generateInitialSchedule } = require("../services/spacedRepetition");
const { recordActivity } = require("../services/statsService");

// Helper to normalize header names
function normalizeKey(str) {
  if (!str) return "";
  return str.toString().toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Parse uploaded excel buffer into raw rows
function parseWorkbook(buffer) {
  const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  return XLSX.utils.sheet_to_json(worksheet, { raw: false, defval: "" });
}

// Map parsed row to problem object
function mapRowToProblem(row) {
  const keys = Object.keys(row);
  const normalizedMap = {};
  keys.forEach(k => {
    normalizedMap[normalizeKey(k)] = row[k];
  });

  const problemName = normalizedMap["problem"] || normalizedMap["problemname"] || normalizedMap["name"] || normalizedMap["title"] || "";
  const leetcodeNumber = normalizedMap["leetcode"] || normalizedMap["leetcodenumber"] || normalizedMap["lc"] || normalizedMap["no"] || normalizedMap["number"] || null;
  const category = normalizedMap["category"] || normalizedMap["topic"] || "Arrays & Hashing";
  const difficulty = normalizedMap["difficulty"] || "Medium";
  const pattern = normalizedMap["pattern"] || normalizedMap["technique"] || "";
  const firstSolved = normalizedMap["firstsolved"] || normalizedMap["firstsolveddate"] || normalizedMap["solveddate"] || normalizedMap["solved"] || "";
  const notes = normalizedMap["notes"] || normalizedMap["note"] || normalizedMap["approach"] || "";
  const solutionLink = normalizedMap["solutionlink"] || normalizedMap["link"] || normalizedMap["url"] || "";

  // Revision dates if present
  const rev1 = normalizedMap["rev1"] || normalizedMap["revision1"] || "";
  const rev2 = normalizedMap["rev2"] || normalizedMap["revision2"] || "";
  const rev3 = normalizedMap["rev3"] || normalizedMap["revision3"] || "";
  const rev4 = normalizedMap["rev4"] || normalizedMap["revision4"] || "";
  const rev5 = normalizedMap["rev5"] || normalizedMap["revision5"] || normalizedMap["mastery"] || "";

  return {
    problemName: problemName.trim(),
    leetcodeNumber: leetcodeNumber ? parseInt(leetcodeNumber, 10) || null : null,
    category: category.trim(),
    difficulty: ["Easy", "Medium", "Hard"].includes(difficulty) ? difficulty : "Medium",
    pattern: pattern.trim(),
    firstSolvedDate: firstSolved ? new Date(firstSolved) : null,
    notes: notes.trim(),
    solutionLink: solutionLink.trim(),
    rev1,
    rev2,
    rev3,
    rev4,
    rev5
  };
}

// POST /api/excel/preview - Upload file and get parsed preview rows
exports.previewExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const rawRows = parseWorkbook(req.file.buffer);
    const parsed = rawRows
      .map(mapRowToProblem)
      .filter(p => p.problemName && p.problemName.length > 0);

    res.json({
      success: true,
      totalRows: parsed.length,
      sample: parsed.slice(0, 10),
      data: parsed
    });
  } catch (error) {
    console.error("Error in previewExcel:", error);
    res.status(500).json({ success: false, message: "Failed to parse spreadsheet: " + error.message });
  }
};

// POST /api/excel/import - Commit import (with merge / overwrite option)
exports.importExcel = async (req, res) => {
  try {
    const { problems, mode } = req.body; // mode: 'merge' or 'replace'

    if (!problems || !Array.isArray(problems) || problems.length === 0) {
      return res.status(400).json({ success: false, message: "No valid problems provided for import" });
    }

    if (mode === "replace") {
      await Problem.deleteMany({});
    }

    let createdCount = 0;
    let updatedCount = 0;

    for (const item of problems) {
      if (!item.problemName) continue;

      let existing = null;
      if (item.leetcodeNumber) {
        existing = await Problem.findOne({ leetcodeNumber: item.leetcodeNumber });
      }
      if (!existing) {
        existing = await Problem.findOne({ problemName: new RegExp(`^${item.problemName.trim()}$`, "i") });
      }

      if (existing) {
        // Merge without destroying existing progress
        if (!existing.notes && item.notes) existing.notes = item.notes;
        if (!existing.pattern && item.pattern) existing.pattern = item.pattern;
        if (!existing.solutionLink && item.solutionLink) existing.solutionLink = item.solutionLink;
        if (!existing.firstSolvedDate && item.firstSolvedDate) {
          existing.firstSolvedDate = new Date(item.firstSolvedDate);
          const schedule = generateInitialSchedule(existing.firstSolvedDate);
          Object.assign(existing, schedule);
          existing.status = "Solved";
          await recordActivity("solve", existing._id, existing.firstSolvedDate);
        }
        await existing.save();
        updatedCount++;
      } else {
        // Create new
        const doc = {
          problemName: item.problemName,
          leetcodeNumber: item.leetcodeNumber,
          category: item.category || "Arrays & Hashing",
          difficulty: item.difficulty || "Medium",
          pattern: item.pattern || "",
          notes: item.notes || "",
          solutionLink: item.solutionLink || "",
          status: "Not Started"
        };

        if (item.firstSolvedDate) {
          doc.firstSolvedDate = new Date(item.firstSolvedDate);
          const schedule = generateInitialSchedule(doc.firstSolvedDate);
          Object.assign(doc, schedule);
          doc.status = "Solved";
        }

        const newDoc = await Problem.create(doc);
        if (doc.firstSolvedDate) {
          await recordActivity("solve", newDoc._id, doc.firstSolvedDate);
        }
        createdCount++;
      }
    }

    res.json({
      success: true,
      message: `Import completed: ${createdCount} created, ${updatedCount} updated`,
      createdCount,
      updatedCount
    });
  } catch (error) {
    console.error("Error in importExcel:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/excel/export - Export all problems to XLSX
exports.exportExcel = async (req, res) => {
  try {
    const problems = await Problem.find({}).sort({ category: 1, leetcodeNumber: 1 });

    const rows = problems.map((p, idx) => {
      const formatDate = d => (d ? new Date(d).toISOString().split("T")[0] : "");
      return {
        "Index": idx + 1,
        "LeetCode #": p.leetcodeNumber || "",
        "Problem Name": p.problemName,
        "Category": p.category,
        "Difficulty": p.difficulty,
        "Pattern": p.pattern || "",
        "Status": p.status,
        "First Solved Date": formatDate(p.firstSolvedDate),
        "Solve Time (min)": p.firstSolveTime || "",
        "Rev 1 Scheduled": formatDate(p.revision1?.scheduledDate),
        "Rev 1 Completed": formatDate(p.revision1?.completedDate),
        "Rev 2 Scheduled": formatDate(p.revision2?.scheduledDate),
        "Rev 2 Completed": formatDate(p.revision2?.completedDate),
        "Rev 3 Scheduled": formatDate(p.revision3?.scheduledDate),
        "Rev 3 Completed": formatDate(p.revision3?.completedDate),
        "Rev 4 Scheduled": formatDate(p.revision4?.scheduledDate),
        "Rev 4 Completed": formatDate(p.revision4?.completedDate),
        "Mastery Review Scheduled": formatDate(p.masteryReview?.scheduledDate),
        "Mastery Review Completed": formatDate(p.masteryReview?.completedDate),
        "Next Revision Date": formatDate(p.nextRevisionDate),
        "Notes": p.notes || "",
        "Solution Link": p.solutionLink || ""
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "DSA Revision Tracker");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Disposition", "attachment; filename=DSA_Revision_Tracker.xlsx");
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.send(buffer);
  } catch (error) {
    console.error("Error in exportExcel:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
