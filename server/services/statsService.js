const { startOfDay, endOfDay, subDays, startOfWeek, endOfWeek, parseISO, format } = require("date-fns");
const Problem = require("../models/Problem");
const ActivityLog = require("../models/ActivityLog");
const { evaluateProblemStatus, formatDateKey } = require("./spacedRepetition");
const { categories } = require("../data/neetcode150");

/**
 * Calculate user streak from ActivityLog
 */
async function calculateStreak(today = new Date()) {
  const todayStr = formatDateKey(today);
  const yesterdayStr = formatDateKey(subDays(today, 1));

  // Find all activity logs where (solvedCount > 0 OR revisionCount > 0)
  const logs = await ActivityLog.find({
    $or: [{ solvedCount: { $gt: 0 } }, { revisionCount: { $gt: 0 } }]
  }).sort({ dateStr: -1 });

  if (!logs || logs.length === 0) {
    return 0;
  }

  const activeDates = new Set(logs.map(l => l.dateStr));

  // Streak is alive if either today or yesterday had activity
  let checkDate = activeDates.has(todayStr) ? today : subDays(today, 1);
  let streak = 0;

  if (!activeDates.has(formatDateKey(checkDate))) {
    return 0;
  }

  while (activeDates.has(formatDateKey(checkDate))) {
    streak++;
    checkDate = subDays(checkDate, 1);
  }

  return streak;
}

/**
 * Record user activity for solving or revising
 */
async function recordActivity(actionType, problemId, date = new Date()) {
  const dateStr = formatDateKey(date);
  
  const updateQuery = {
    $addToSet: { problemIds: problemId }
  };

  if (actionType === "solve") {
    updateQuery.$inc = { solvedCount: 1 };
  } else if (actionType === "revision") {
    updateQuery.$inc = { revisionCount: 1 };
  } else if (actionType === "mastery") {
    updateQuery.$inc = { masteredCount: 1, revisionCount: 1 };
  }

  await ActivityLog.findOneAndUpdate(
    { dateStr },
    updateQuery,
    { upsert: true, new: true }
  );
}

/**
 * Compute comprehensive dashboard analytics dynamically
 */
async function getDashboardStats(referenceDate = new Date()) {
  const problems = await Problem.find({});
  const streak = await calculateStreak(referenceDate);

  const todayStart = startOfDay(referenceDate);
  const todayEnd = endOfDay(referenceDate);

  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(referenceDate, { weekStartsOn: 1 });

  let totalProblems = problems.length;
  let solvedProblems = 0;
  let masteredCount = 0;
  let dueTodayCount = 0;
  let overdueCount = 0;
  let inProgressCount = 0;

  // Category map
  const categoryMap = {};
  categories.forEach(cat => {
    categoryMap[cat] = {
      category: cat,
      total: 0,
      solved: 0,
      mastered: 0,
      percentage: 0
    };
  });

  // Difficulty map
  const difficultyMap = {
    Easy: { difficulty: "Easy", total: 0, solved: 0, percentage: 0 },
    Medium: { difficulty: "Medium", total: 0, solved: 0, percentage: 0 },
    Hard: { difficulty: "Hard", total: 0, solved: 0, percentage: 0 }
  };

  problems.forEach(p => {
    // Populate category total
    if (!categoryMap[p.category]) {
      categoryMap[p.category] = { category: p.category, total: 0, solved: 0, mastered: 0, percentage: 0 };
    }
    categoryMap[p.category].total++;

    // Populate difficulty total
    if (difficultyMap[p.difficulty]) {
      difficultyMap[p.difficulty].total++;
    }

    const currentStatus = evaluateProblemStatus(p, referenceDate);

    const isSolved = Boolean(p.firstSolvedDate);
    if (isSolved) {
      solvedProblems++;
      categoryMap[p.category].solved++;
      if (difficultyMap[p.difficulty]) {
        difficultyMap[p.difficulty].solved++;
      }
    }

    if (currentStatus === "Mastered" || p.status === "Mastered") {
      masteredCount++;
      categoryMap[p.category].mastered++;
    } else if (currentStatus === "Overdue") {
      overdueCount++;
    } else if (currentStatus === "Revision Due") {
      dueTodayCount++;
    } else if (currentStatus === "In Progress" || currentStatus === "Solved") {
      inProgressCount++;
    }
  });

  // Calculate percentages
  Object.values(categoryMap).forEach(cat => {
    cat.percentage = cat.total > 0 ? Math.round((cat.solved / cat.total) * 100) : 0;
  });

  Object.values(difficultyMap).forEach(diff => {
    diff.percentage = diff.total > 0 ? Math.round((diff.solved / diff.total) * 100) : 0;
  });

  const remainingProblems = Math.max(0, totalProblems - solvedProblems);
  const progressPercentage = totalProblems > 0 ? Math.round((solvedProblems / totalProblems) * 100) : 0;

  // Weekly counts from Activity Logs
  const weeklyLogs = await ActivityLog.find({
    createdAt: { $gte: weekStart, $lte: weekEnd }
  });

  let weeklySolved = 0;
  let weeklyRevisions = 0;
  let weeklyMastered = 0;

  weeklyLogs.forEach(log => {
    weeklySolved += log.solvedCount || 0;
    weeklyRevisions += log.revisionCount || 0;
    weeklyMastered += log.masteredCount || 0;
  });

  return {
    overview: {
      totalProblems,
      solvedProblems,
      remainingProblems,
      dueToday: dueTodayCount,
      overdue: overdueCount,
      mastered: masteredCount,
      inProgress: inProgressCount,
      progressPercentage,
      streak
    },
    weekly: {
      solved: weeklySolved,
      revisions: weeklyRevisions,
      mastered: weeklyMastered,
      overdue: overdueCount,
      streak
    },
    categoryProgress: Object.values(categoryMap),
    difficultyDistribution: Object.values(difficultyMap)
  };
}

module.exports = {
  calculateStreak,
  recordActivity,
  getDashboardStats
};
