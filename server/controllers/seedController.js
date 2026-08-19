const Problem = require("../models/Problem");
const ActivityLog = require("../models/ActivityLog");
const { neetcode150 } = require("../data/neetcode150");
const { subDays, addDays, startOfDay } = require("date-fns");

// POST /api/seed/neetcode150 - Seed clean NeetCode 150 problem list
exports.seedNeetCode150 = async (req, res) => {
  try {
    let created = 0;
    let existingCount = 0;

    for (const item of neetcode150) {
      const exists = await Problem.findOne({
        $or: [{ leetcodeNumber: item.leetcodeNumber }, { problemName: item.problemName }]
      });

      if (!exists) {
        await Problem.create({
          ...item,
          status: "Not Started"
        });
        created++;
      } else {
        existingCount++;
      }
    }

    res.json({
      success: true,
      message: `NeetCode 150 seeded successfully: ${created} created, ${existingCount} already present.`,
      total: await Problem.countDocuments()
    });
  } catch (error) {
    console.error("Error in seedNeetCode150:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/seed/sample - Seed realistic sample data for testing the UI
exports.seedSampleData = async (req, res) => {
  try {
    // First ensure NeetCode 150 exists
    for (const item of neetcode150) {
      const exists = await Problem.findOne({
        $or: [{ leetcodeNumber: item.leetcodeNumber }, { problemName: item.problemName }]
      });
      if (!exists) {
        await Problem.create({ ...item, status: "Not Started" });
      }
    }

    const today = startOfDay(new Date());

    // 1. Problem 1: Two Sum (#1) -> Revision 2 Due Today
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 1 },
      {
        firstSolvedDate: subDays(today, 4),
        firstSolveTime: 15,
        currentRevisionStage: 2,
        revision1: {
          scheduledDate: subDays(today, 3),
          completedDate: subDays(today, 3),
          status: "Completed",
          performance: "Solved independently",
          timeTaken: 10,
          notes: "Used hash map storing num -> index. Very smooth."
        },
        revision2: {
          scheduledDate: today,
          status: "Pending"
        },
        nextRevisionDate: today,
        status: "Revision Due",
        notes: "Hash map approach: complement = target - num. One pass O(n).",
        revisionHistory: [
          {
            revisionNumber: 1,
            revisionName: "Revision 1",
            scheduledDate: subDays(today, 3),
            completedDate: subDays(today, 3),
            performance: "Solved independently",
            timeTaken: 10,
            notes: "Quick recall of complement lookup."
          }
        ]
      }
    );

    // 2. Problem 2: Group Anagrams (#49) -> Revision 3 Overdue by 2 days
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 49 },
      {
        firstSolvedDate: subDays(today, 12),
        firstSolveTime: 25,
        currentRevisionStage: 3,
        revision1: {
          scheduledDate: subDays(today, 11),
          completedDate: subDays(today, 11),
          status: "Completed",
          performance: "Needed a hint",
          timeTaken: 20,
          notes: "Remember tuple of character counts (size 26) as key."
        },
        revision2: {
          scheduledDate: subDays(today, 9),
          completedDate: subDays(today, 9),
          status: "Completed",
          performance: "Solved with difficulty",
          timeTaken: 18,
          notes: "Sorted string as key is simpler to implement in JS/Python."
        },
        revision3: {
          scheduledDate: subDays(today, 2),
          status: "Pending"
        },
        nextRevisionDate: subDays(today, 2),
        status: "Overdue",
        notes: "Key can be Array(26).fill(0).join('#') or sorted string.",
        revisionHistory: [
          {
            revisionNumber: 1,
            revisionName: "Revision 1",
            scheduledDate: subDays(today, 11),
            completedDate: subDays(today, 11),
            performance: "Needed a hint",
            timeTaken: 20,
            notes: "Needed hint on key serialization."
          },
          {
            revisionNumber: 2,
            revisionName: "Revision 2",
            scheduledDate: subDays(today, 9),
            completedDate: subDays(today, 9),
            performance: "Solved with difficulty",
            timeTaken: 18,
            notes: "Got it with sorted string approach."
          }
        ]
      }
    );

    // 3. Problem 3: Valid Anagram (#242) -> Revision 1 Due Today
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 242 },
      {
        firstSolvedDate: subDays(today, 1),
        firstSolveTime: 8,
        currentRevisionStage: 1,
        revision1: {
          scheduledDate: today,
          status: "Pending"
        },
        nextRevisionDate: today,
        status: "Revision Due",
        notes: "Count frequencies in array of size 26 or Map.",
        revisionHistory: []
      }
    );

    // 4. Problem 4: Contains Duplicate (#217) -> Mastered
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 217 },
      {
        firstSolvedDate: subDays(today, 45),
        firstSolveTime: 5,
        currentRevisionStage: 5,
        revision1: {
          scheduledDate: subDays(today, 44),
          completedDate: subDays(today, 44),
          status: "Completed",
          performance: "Solved instantly",
          timeTaken: 3
        },
        revision2: {
          scheduledDate: subDays(today, 41),
          completedDate: subDays(today, 41),
          status: "Completed",
          performance: "Solved instantly",
          timeTaken: 2
        },
        revision3: {
          scheduledDate: subDays(today, 34),
          completedDate: subDays(today, 34),
          status: "Completed",
          performance: "Solved instantly",
          timeTaken: 2
        },
        revision4: {
          scheduledDate: subDays(today, 20),
          completedDate: subDays(today, 20),
          status: "Completed",
          performance: "Solved instantly",
          timeTaken: 2
        },
        masteryReview: {
          scheduledDate: subDays(today, 2),
          completedDate: subDays(today, 2),
          status: "Completed",
          performance: "Solved instantly",
          timeTaken: 2,
          notes: "Fully mastered. Set lookup is instantaneous."
        },
        nextRevisionDate: null,
        status: "Mastered",
        notes: "Use Set for O(n) time and O(n) space.",
        revisionHistory: [
          {
            revisionNumber: 1,
            revisionName: "Revision 1",
            scheduledDate: subDays(today, 44),
            completedDate: subDays(today, 44),
            performance: "Solved instantly",
            timeTaken: 3
          },
          {
            revisionNumber: 2,
            revisionName: "Revision 2",
            scheduledDate: subDays(today, 41),
            completedDate: subDays(today, 41),
            performance: "Solved instantly",
            timeTaken: 2
          },
          {
            revisionNumber: 3,
            revisionName: "Revision 3",
            scheduledDate: subDays(today, 34),
            completedDate: subDays(today, 34),
            performance: "Solved instantly",
            timeTaken: 2
          },
          {
            revisionNumber: 4,
            revisionName: "Revision 4",
            scheduledDate: subDays(today, 20),
            completedDate: subDays(today, 20),
            performance: "Solved instantly",
            timeTaken: 2
          },
          {
            revisionNumber: 5,
            revisionName: "Mastery Review",
            scheduledDate: subDays(today, 2),
            completedDate: subDays(today, 2),
            performance: "Solved instantly",
            timeTaken: 2,
            notes: "Instant recall!"
          }
        ]
      }
    );

    // 5. Problem 5: Top K Frequent Elements (#347) -> Revision 1 Scheduled Tomorrow
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 347 },
      {
        firstSolvedDate: today,
        firstSolveTime: 20,
        currentRevisionStage: 1,
        revision1: {
          scheduledDate: addDays(today, 1),
          status: "Pending"
        },
        nextRevisionDate: addDays(today, 1),
        status: "In Progress",
        notes: "Bucket sort by frequency array: buckets[freq] = [elements]. O(n) time.",
        revisionHistory: []
      }
    );

    // 6. Problem 6: Valid Palindrome (#125) -> Revision 2 Scheduled in 3 days
    await Problem.findOneAndUpdate(
      { leetcodeNumber: 125 },
      {
        firstSolvedDate: subDays(today, 2),
        firstSolveTime: 10,
        currentRevisionStage: 2,
        revision1: {
          scheduledDate: subDays(today, 1),
          completedDate: subDays(today, 1),
          status: "Completed",
          performance: "Solved independently",
          timeTaken: 6
        },
        revision2: {
          scheduledDate: addDays(today, 3),
          status: "Pending"
        },
        nextRevisionDate: addDays(today, 3),
        status: "In Progress",
        notes: "Two pointers inward. Skip non-alphanumeric chars with regex /^[a-z0-9]$/i.",
        revisionHistory: [
          {
            revisionNumber: 1,
            revisionName: "Revision 1",
            scheduledDate: subDays(today, 1),
            completedDate: subDays(today, 1),
            performance: "Solved independently",
            timeTaken: 6
          }
        ]
      }
    );

    // Populate Activity Logs for streak of 5 days
    for (let i = 0; i <= 4; i++) {
      const logDate = subDays(today, i);
      const dateStr = logDate.toISOString().split("T")[0];
      await ActivityLog.findOneAndUpdate(
        { dateStr },
        {
          dateStr,
          solvedCount: i === 0 ? 1 : 2,
          revisionCount: i === 0 ? 0 : 3,
          masteredCount: i === 2 ? 1 : 0
        },
        { upsert: true }
      );
    }

    res.json({
      success: true,
      message: "Sample test problems and 5-day activity streak seeded successfully!"
    });
  } catch (error) {
    console.error("Error in seedSampleData:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/seed/clear - Clear database
exports.clearAll = async (req, res) => {
  try {
    await Problem.deleteMany({});
    await ActivityLog.deleteMany({});
    res.json({ success: true, message: "All problems and activity logs cleared." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
