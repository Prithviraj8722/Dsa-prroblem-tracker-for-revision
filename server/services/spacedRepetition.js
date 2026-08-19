const { addDays, startOfDay, endOfDay, isBefore, isAfter, isToday, parseISO, format } = require("date-fns");

/**
 * Adaptive Spaced Repetition Algorithm
 * 
 * Performance multipliers / intervals:
 * - Couldn't solve:       +1 day
 * - Needed a hint:        +2 days
 * - Solved with difficulty: +3 days
 * - Solved independently: +7 days
 * - Solved instantly:     +14 days
 */

const PERFORMANCE_DAYS = {
  "Couldn't solve": 1,
  "Needed a hint": 2,
  "Solved with difficulty": 3,
  "Solved independently": 7,
  "Solved instantly": 14
};

const DEFAULT_SCHEDULE_DELTAS = {
  1: 1,   // Rev 1 = solveDate + 1 day
  2: 3,   // Rev 2 = Rev 1 + 3 days
  3: 7,   // Rev 3 = Rev 2 + 7 days
  4: 14,  // Rev 4 = Rev 3 + 14 days
  5: 30   // Mastery Review = Rev 4 + 30 days
};

/**
 * Generate initial preview schedule starting from first solved date
 */
function generateInitialSchedule(firstSolvedDate) {
  if (!firstSolvedDate) return null;
  const baseDate = startOfDay(typeof firstSolvedDate === "string" ? parseISO(firstSolvedDate) : firstSolvedDate);
  
  const rev1 = addDays(baseDate, 1);
  const rev2 = addDays(rev1, 3);
  const rev3 = addDays(rev2, 7);
  const rev4 = addDays(rev3, 14);
  const mastery = addDays(rev4, 30);

  return {
    revision1: { scheduledDate: rev1, status: "Pending" },
    revision2: { scheduledDate: rev2, status: "Not Scheduled" },
    revision3: { scheduledDate: rev3, status: "Not Scheduled" },
    revision4: { scheduledDate: rev4, status: "Not Scheduled" },
    masteryReview: { scheduledDate: mastery, status: "Not Scheduled" },
    nextRevisionDate: rev1,
    currentRevisionStage: 1
  };
}

/**
 * Calculate the next revision date adaptively based on user performance & actual completion date
 * 
 * @param {string} performance - Recall performance rating
 * @param {Date|string} completedDate - The actual date when revision was completed
 * @param {number} currentStage - Current revision stage (1 to 5)
 * @returns {{ nextDate: Date, nextStage: number, isMastered: boolean }}
 */
function calculateNextRevision(performance, completedDate, currentStage = 1) {
  const actualDate = startOfDay(typeof completedDate === "string" ? parseISO(completedDate) : completedDate || new Date());
  
  let daysToAdd = PERFORMANCE_DAYS[performance] || 3;
  let nextStage = currentStage + 1;
  let isMastered = false;

  // If user is completing Mastery Review (stage 5)
  if (currentStage >= 5) {
    if (performance === "Solved independently" || performance === "Solved instantly") {
      isMastered = true;
      return {
        nextDate: null,
        nextStage: 5,
        isMastered: true
      };
    } else {
      // If user struggled during mastery review, keep them in mastery review loop with shorter interval
      return {
        nextDate: addDays(actualDate, daysToAdd),
        nextStage: 5,
        isMastered: false
      };
    }
  }

  // If completing stage 4 and heading to mastery review
  if (currentStage === 4) {
    if (performance === "Solved instantly") {
      daysToAdd = 30; // Solid recall, schedule mastery review in 30 days
    } else if (performance === "Solved independently") {
      daysToAdd = 21;
    }
  }

  // If user couldn't solve, do not advance stage or repeat current stage with 1-day interval
  if (performance === "Couldn't solve") {
    return {
      nextDate: addDays(actualDate, 1),
      nextStage: currentStage, // Repeat same stage
      isMastered: false
    };
  }

  const nextDate = addDays(actualDate, daysToAdd);

  return {
    nextDate,
    nextStage,
    isMastered
  };
}

/**
 * Dynamically evaluate problem status against the current date
 */
function evaluateProblemStatus(problem, referenceDate = new Date()) {
  if (!problem.firstSolvedDate) {
    return "Not Started";
  }

  if (problem.status === "Mastered" && !problem.nextRevisionDate) {
    return "Mastered";
  }

  if (!problem.nextRevisionDate) {
    return problem.status || "Solved";
  }

  const today = startOfDay(referenceDate);
  const revDate = startOfDay(new Date(problem.nextRevisionDate));

  if (isBefore(revDate, today)) {
    return "Overdue";
  } else if (isToday(revDate) || revDate.getTime() === today.getTime()) {
    return "Revision Due";
  } else {
    return "In Progress";
  }
}

/**
 * Format date to YYYY-MM-DD string
 */
function formatDateKey(date = new Date()) {
  return format(date, "yyyy-MM-dd");
}

module.exports = {
  PERFORMANCE_DAYS,
  DEFAULT_SCHEDULE_DELTAS,
  generateInitialSchedule,
  calculateNextRevision,
  evaluateProblemStatus,
  formatDateKey
};
