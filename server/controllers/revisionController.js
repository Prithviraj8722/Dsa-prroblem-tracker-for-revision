const Problem = require("../models/Problem");
const { calculateNextRevision, evaluateProblemStatus, formatDateKey } = require("../services/spacedRepetition");
const { recordActivity } = require("../services/statsService");
const { startOfDay, endOfDay, addDays, isBefore, isToday, parseISO, format } = require("date-fns");

// POST /api/problems/:id/revisions - Complete a revision session
exports.completeRevision = async (req, res) => {
  try {
    const { id } = req.params;
    const { performance, completedDate, timeTaken, notes } = req.body;

    if (!performance) {
      return res.status(400).json({ success: false, message: "Performance rating is required" });
    }

    const problem = await Problem.findById(id);
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }

    const actualCompletedDate = completedDate ? new Date(completedDate) : new Date();
    const currentStage = problem.currentRevisionStage || 1;
    const scheduledDate = problem.nextRevisionDate || actualCompletedDate;

    const stageNames = {
      1: "Revision 1",
      2: "Revision 2",
      3: "Revision 3",
      4: "Revision 4",
      5: "Mastery Review"
    };

    const stageKeyMap = {
      1: "revision1",
      2: "revision2",
      3: "revision3",
      4: "revision4",
      5: "masteryReview"
    };

    // Update current stage object
    const currentKey = stageKeyMap[currentStage] || "revision1";
    if (problem[currentKey]) {
      problem[currentKey].completedDate = actualCompletedDate;
      problem[currentKey].status = "Completed";
      problem[currentKey].performance = performance;
      problem[currentKey].timeTaken = timeTaken ? Number(timeTaken) : 0;
      if (notes) {
        problem[currentKey].notes = notes;
      }
    }

    // Add to revisionHistory array
    problem.revisionHistory.push({
      revisionNumber: currentStage,
      revisionName: stageNames[currentStage] || `Revision ${currentStage}`,
      scheduledDate,
      completedDate: actualCompletedDate,
      performance,
      timeTaken: timeTaken ? Number(timeTaken) : 0,
      notes: notes || ""
    });

    if (notes) {
      problem.notes = notes; // update latest notes
    }

    // Calculate next adaptive revision
    const { nextDate, nextStage, isMastered } = calculateNextRevision(
      performance,
      actualCompletedDate,
      currentStage
    );

    if (isMastered) {
      problem.status = "Mastered";
      problem.nextRevisionDate = null;
      problem.currentRevisionStage = 5;
      if (problem.masteryReview) {
        problem.masteryReview.status = "Completed";
      }
      await recordActivity("mastery", problem._id, actualCompletedDate);
    } else {
      problem.currentRevisionStage = nextStage;
      problem.nextRevisionDate = nextDate;
      problem.status = "In Progress";

      const nextKey = stageKeyMap[nextStage];
      if (nextKey && problem[nextKey]) {
        problem[nextKey].scheduledDate = nextDate;
        problem[nextKey].status = "Pending";
      }
      await recordActivity("revision", problem._id, actualCompletedDate);
    }

    await problem.save();

    const dynamicStatus = evaluateProblemStatus(problem, new Date());
    const result = problem.toObject();
    result.dynamicStatus = dynamicStatus;

    res.json({
      success: true,
      message: isMastered ? "Problem Mastered! Outstanding job!" : "Revision completed successfully!",
      isMastered,
      nextRevisionDate: nextDate,
      data: result
    });
  } catch (error) {
    console.error("Error in completeRevision:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/revisions/today - Get problems due today or overdue
exports.getTodayRevisions = async (req, res) => {
  try {
    const problems = await Problem.find({
      firstSolvedDate: { $ne: null },
      nextRevisionDate: { $ne: null },
      status: { $ne: "Mastered" }
    }).sort({ nextRevisionDate: 1 });

    const now = new Date();
    const todayStart = startOfDay(now);
    const todayEnd = endOfDay(now);

    const dueToday = [];
    const overdue = [];

    problems.forEach(p => {
      const revDate = new Date(p.nextRevisionDate);
      const dynamicStatus = evaluateProblemStatus(p, now);
      const item = p.toObject();
      item.dynamicStatus = dynamicStatus;

      if (isBefore(revDate, todayStart)) {
        overdue.push(item);
      } else if (revDate >= todayStart && revDate <= todayEnd) {
        dueToday.push(item);
      }
    });

    res.json({
      success: true,
      data: {
        allDue: [...overdue, ...dueToday],
        dueToday,
        overdue,
        totalDue: dueToday.length + overdue.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/revisions/overdue - Get strictly overdue revisions
exports.getOverdueRevisions = async (req, res) => {
  try {
    const now = new Date();
    const todayStart = startOfDay(now);

    const problems = await Problem.find({
      firstSolvedDate: { $ne: null },
      nextRevisionDate: { $lt: todayStart },
      status: { $ne: "Mastered" }
    }).sort({ nextRevisionDate: 1 });

    const data = problems.map(p => {
      const item = p.toObject();
      item.dynamicStatus = "Overdue";
      return item;
    });

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/revisions/upcoming - Next 14 days
exports.getUpcomingRevisions = async (req, res) => {
  try {
    const now = new Date();
    const todayEnd = endOfDay(now);
    const futureLimit = endOfDay(addDays(now, 14));

    const problems = await Problem.find({
      firstSolvedDate: { $ne: null },
      nextRevisionDate: { $gt: todayEnd, $lte: futureLimit },
      status: { $ne: "Mastered" }
    }).sort({ nextRevisionDate: 1 });

    const data = problems.map(p => {
      const item = p.toObject();
      item.dynamicStatus = "In Progress";
      return item;
    });

    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/revisions/calendar - Calendar data mapping for month
exports.getCalendarRevisions = async (req, res) => {
  try {
    const { year, month } = req.query; // month 1-12
    const now = new Date();
    const targetYear = year ? parseInt(year, 10) : now.getFullYear();
    const targetMonth = month ? parseInt(month, 10) - 1 : now.getMonth();

    const monthStart = new Date(targetYear, targetMonth, 1);
    const monthEnd = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59);

    const problems = await Problem.find({
      $or: [
        { nextRevisionDate: { $gte: monthStart, $lte: monthEnd } },
        { "revisionHistory.completedDate": { $gte: monthStart, $lte: monthEnd } }
      ]
    });

    // Aggregate by YYYY-MM-DD
    const calendarMap = {};

    problems.forEach(p => {
      const dynamicStatus = evaluateProblemStatus(p, now);
      const plain = p.toObject();
      plain.dynamicStatus = dynamicStatus;

      // Check scheduled next revision
      if (p.nextRevisionDate) {
        const nextDate = new Date(p.nextRevisionDate);
        if (nextDate >= monthStart && nextDate <= monthEnd) {
          const key = format(nextDate, "yyyy-MM-dd");
          if (!calendarMap[key]) {
            calendarMap[key] = { dateStr: key, scheduled: [], completed: [] };
          }
          calendarMap[key].scheduled.push(plain);
        }
      }

      // Check past completed revisions in this month
      if (p.revisionHistory && p.revisionHistory.length > 0) {
        p.revisionHistory.forEach(hist => {
          if (hist.completedDate) {
            const compDate = new Date(hist.completedDate);
            if (compDate >= monthStart && compDate <= monthEnd) {
              const key = format(compDate, "yyyy-MM-dd");
              if (!calendarMap[key]) {
                calendarMap[key] = { dateStr: key, scheduled: [], completed: [] };
              }
              calendarMap[key].completed.push({
                problem: plain,
                history: hist
              });
            }
          }
        });
      }
    });

    res.json({ success: true, data: calendarMap });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
