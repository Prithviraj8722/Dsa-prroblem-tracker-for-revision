const { addDays, startOfDay, endOfDay, isBefore, isAfter, isToday, format, parseISO } = require("date-fns");
const XLSX = require("xlsx");
const Problem = require("../models/Problem");

// Striver DSA Topics
const STRIVER_TOPICS = [
  "Arrays",
  "Binary Search",
  "Strings",
  "Linked List",
  "Recursion",
  "Bit Manipulation",
  "Stack & Queue",
  "Sliding Window",
  "Heaps",
  "Greedy",
  "Binary Trees",
  "BST",
  "Graphs",
  "Dynamic Programming",
  "Tries"
];

// Calculate fixed revision schedule (+7d, +10d, +20d, +30d)
function calculateSchedule(solvedDate) {
  const base = startOfDay(typeof solvedDate === "string" ? parseISO(solvedDate) : new Date(solvedDate));
  return {
    revision1: { date: addDays(base, 7), completed: false, completedDate: null },
    revision2: { date: addDays(base, 10), completed: false, completedDate: null },
    revision3: { date: addDays(base, 20), completed: false, completedDate: null },
    revision4: { date: addDays(base, 30), completed: false, completedDate: null }
  };
}

// GET /api/problems - List all problems with search & topic filter
exports.getProblems = async (req, res) => {
  try {
    const { search, topic } = req.query;
    let filter = {};

    if (topic && topic !== "All") {
      filter.topic = topic;
    }

    if (search && search.trim()) {
      filter.problemName = new RegExp(search.trim(), "i");
    }

    const problems = await Problem.find(filter).sort({ nextRevisionDate: 1, createdAt: -1 });

    const formatted = problems.map(p => {
      // Calculate progress (e.g. 1/4)
      let completedCount = 0;
      if (p.revision1?.completed) completedCount++;
      if (p.revision2?.completed) completedCount++;
      if (p.revision3?.completed) completedCount++;
      if (p.revision4?.completed) completedCount++;

      return {
        ...p.toObject(),
        progressText: `${completedCount} / 4`,
        completedCount
      };
    });

    res.json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/problems/dashboard - Simple summary + Today's Revisions + Upcoming
exports.getDashboard = async (req, res) => {
  try {
    const problems = await Problem.find({});
    const todayEnd = endOfDay(new Date());
    const todayStart = startOfDay(new Date());

    let problemsSolved = problems.length;
    let revisionsCompleted = 0;
    let todayRevisions = [];
    const upcomingMap = {};

    problems.forEach(p => {
      // Count completed revisions
      if (p.revision1?.completed) revisionsCompleted++;
      if (p.revision2?.completed) revisionsCompleted++;
      if (p.revision3?.completed) revisionsCompleted++;
      if (p.revision4?.completed) revisionsCompleted++;

      if (p.status === "Completed" || !p.nextRevisionDate) {
        return;
      }

      const nextRevDate = new Date(p.nextRevisionDate);

      // Determine current revision stage
      let currentRevisionNumber = 1;
      if (!p.revision1?.completed) currentRevisionNumber = 1;
      else if (!p.revision2?.completed) currentRevisionNumber = 2;
      else if (!p.revision3?.completed) currentRevisionNumber = 3;
      else if (!p.revision4?.completed) currentRevisionNumber = 4;

      const item = {
        _id: p._id,
        problemName: p.problemName,
        topic: p.topic,
        problemLink: p.problemLink,
        notes: p.notes,
        solvedDate: p.solvedDate,
        currentRevisionNumber,
        revisionStageName: `Revision ${currentRevisionNumber}`,
        nextRevisionDate: p.nextRevisionDate
      };

      // Check if due today or overdue
      if (nextRevDate <= todayEnd) {
        todayRevisions.push(item);
      } else {
        // Group upcoming by date (formatted as dd MMM, e.g. 26 Aug)
        const dateKey = format(nextRevDate, "d MMM");
        if (!upcomingMap[dateKey]) {
          upcomingMap[dateKey] = {
            dateKey,
            rawDate: nextRevDate,
            problems: []
          };
        }
        upcomingMap[dateKey].problems.push(item);
      }
    });

    // Sort upcoming dates chronologically
    const upcomingList = Object.values(upcomingMap).sort(
      (a, b) => new Date(a.rawDate) - new Date(b.rawDate)
    );

    res.json({
      success: true,
      data: {
        stats: {
          problemsSolved,
          revisionsCompleted,
          dueTodayCount: todayRevisions.length
        },
        todayRevisions,
        upcomingRevisions: upcomingList,
        topics: STRIVER_TOPICS
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/problems/:id - Single problem
exports.getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }
    res.json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/problems - Add Problem
exports.createProblem = async (req, res) => {
  try {
    const { problemName, topic, problemLink, solvedDate, notes } = req.body;

    if (!problemName || !topic) {
      return res.status(400).json({ success: false, message: "Problem name and topic are required" });
    }

    const sDate = solvedDate ? new Date(solvedDate) : new Date();
    const schedule = calculateSchedule(sDate);

    const problem = await Problem.create({
      problemName: problemName.trim(),
      topic: topic.trim(),
      problemLink: problemLink ? problemLink.trim() : "",
      solvedDate: sDate,
      notes: notes ? notes.trim() : "",
      revision1: schedule.revision1,
      revision2: schedule.revision2,
      revision3: schedule.revision3,
      revision4: schedule.revision4,
      nextRevisionDate: schedule.revision1.date,
      status: "In Progress"
    });

    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// POST /api/problems/:id/revise - Mark Revision Complete
exports.markRevision = async (req, res) => {
  try {
    const { id } = req.params;
    const { revisionNumber } = req.body; // 1, 2, 3, or 4

    const problem = await Problem.findById(id);
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }

    const now = new Date();

    // If specific revisionNumber provided, mark it; else find first uncompleted
    let targetRev = revisionNumber;
    if (!targetRev) {
      if (!problem.revision1?.completed) targetRev = 1;
      else if (!problem.revision2?.completed) targetRev = 2;
      else if (!problem.revision3?.completed) targetRev = 3;
      else if (!problem.revision4?.completed) targetRev = 4;
    }

    if (targetRev === 1) {
      problem.revision1.completed = true;
      problem.revision1.completedDate = now;
      problem.nextRevisionDate = problem.revision2.date;
    } else if (targetRev === 2) {
      problem.revision2.completed = true;
      problem.revision2.completedDate = now;
      problem.nextRevisionDate = problem.revision3.date;
    } else if (targetRev === 3) {
      problem.revision3.completed = true;
      problem.revision3.completedDate = now;
      problem.nextRevisionDate = problem.revision4.date;
    } else if (targetRev === 4) {
      problem.revision4.completed = true;
      problem.revision4.completedDate = now;
      problem.nextRevisionDate = null;
      problem.status = "Completed";
    }

    // Check if all are completed
    if (
      problem.revision1?.completed &&
      problem.revision2?.completed &&
      problem.revision3?.completed &&
      problem.revision4?.completed
    ) {
      problem.status = "Completed";
      problem.nextRevisionDate = null;
    }

    await problem.save();

    res.json({
      success: true,
      message: `Revision ${targetRev} marked as completed!`,
      data: problem
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/problems/:id - Delete problem
exports.deleteProblem = async (req, res) => {
  try {
    await Problem.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Problem deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/problems/seed-sample - Seed clean sample Striver problems
exports.seedSampleData = async (req, res) => {
  try {
    await Problem.deleteMany({});

    const today = new Date();

    // 1. Two Sum -> Solved 7 days ago -> Revision 1 Due Today
    const d1 = addDays(today, -7);
    const s1 = calculateSchedule(d1);
    await Problem.create({
      problemName: "Two Sum",
      topic: "Arrays",
      problemLink: "https://leetcode.com/problems/two-sum/",
      solvedDate: d1,
      notes: "Use HashMap to store value -> index in one pass O(N).",
      revision1: s1.revision1,
      revision2: s1.revision2,
      revision3: s1.revision3,
      revision4: s1.revision4,
      nextRevisionDate: s1.revision1.date,
      status: "In Progress"
    });

    // 2. Contains Duplicate -> Solved 10 days ago, Rev 1 was completed, Rev 2 Due Today
    const d2 = addDays(today, -10);
    const s2 = calculateSchedule(d2);
    s2.revision1.completed = true;
    s2.revision1.completedDate = addDays(d2, 7);
    await Problem.create({
      problemName: "Contains Duplicate",
      topic: "Arrays",
      problemLink: "https://leetcode.com/problems/contains-duplicate/",
      solvedDate: d2,
      notes: "Use HashSet to detect duplicate numbers in O(N).",
      revision1: s2.revision1,
      revision2: s2.revision2,
      revision3: s2.revision3,
      revision4: s2.revision4,
      nextRevisionDate: s2.revision2.date,
      status: "In Progress"
    });

    // 3. Maximum Subarray -> Solved 2 days ago -> Rev 1 due in 5 days
    const d3 = addDays(today, -2);
    const s3 = calculateSchedule(d3);
    await Problem.create({
      problemName: "Maximum Subarray",
      topic: "Arrays",
      problemLink: "https://leetcode.com/problems/maximum-subarray/",
      solvedDate: d3,
      notes: "Kadane's Algorithm: keep max running sum, reset if sum < 0.",
      revision1: s3.revision1,
      revision2: s3.revision2,
      revision3: s3.revision3,
      revision4: s3.revision4,
      nextRevisionDate: s3.revision1.date,
      status: "In Progress"
    });

    // 4. Move Zeroes -> Solved 1 day ago -> Rev 1 due in 6 days
    const d4 = addDays(today, -1);
    const s4 = calculateSchedule(d4);
    await Problem.create({
      problemName: "Move Zeroes",
      topic: "Arrays",
      problemLink: "https://leetcode.com/problems/move-zeroes/",
      solvedDate: d4,
      notes: "Two pointers: swap non-zero elements with zero pointer.",
      revision1: s4.revision1,
      revision2: s4.revision2,
      revision3: s4.revision3,
      revision4: s4.revision4,
      nextRevisionDate: s4.revision1.date,
      status: "In Progress"
    });

    res.json({ success: true, message: "Sample Striver DSA problems loaded!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Simple Excel Export
exports.exportExcel = async (req, res) => {
  try {
    const problems = await Problem.find({}).sort({ topic: 1, problemName: 1 });
    const rows = problems.map(p => ({
      "Problem Name": p.problemName,
      "Topic": p.topic,
      "Link": p.problemLink,
      "Solved Date": p.solvedDate ? format(new Date(p.solvedDate), "yyyy-MM-dd") : "",
      "Revision 1": p.revision1?.completed ? "Completed" : p.revision1?.date ? format(new Date(p.revision1.date), "yyyy-MM-dd") : "",
      "Revision 2": p.revision2?.completed ? "Completed" : p.revision2?.date ? format(new Date(p.revision2.date), "yyyy-MM-dd") : "",
      "Revision 3": p.revision3?.completed ? "Completed" : p.revision3?.date ? format(new Date(p.revision3.date), "yyyy-MM-dd") : "",
      "Revision 4": p.revision4?.completed ? "Completed" : p.revision4?.date ? format(new Date(p.revision4.date), "yyyy-MM-dd") : "",
      "Status": p.status,
      "Notes": p.notes || ""
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Striver DSA Tracker");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
    res.setHeader("Content-Disposition", "attachment; filename=Striver_DSA_Tracker.xlsx");
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
