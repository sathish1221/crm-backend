import { Lead } from "../leads/lead.model.js";
import { Task } from "../tasks/task.model.js";

export async function getDashboardStats() {
  const now = new Date();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  const [leadStats, taskStats] = await Promise.all([
    Lead.aggregate([
      { $match: { deletedAt: null } },
      {
        $group: {
          _id: null,
          totalLeads: { $sum: 1 },
          qualifiedLeads: {
            $sum: { $cond: [{ $eq: ["$status", "qualified"] }, 1, 0] },
          },
        },
      },
    ]),
    Task.aggregate([
      {
        $group: {
          _id: null,
          tasksDueToday: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $gte: ["$dueDate", startOfToday] },
                    { $lt: ["$dueDate", startOfTomorrow] },
                    { $ne: ["$status", "completed"] },
                  ],
                },
                1,
                0,
              ],
            },
          },
          completedTasks: {
            $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
          },
        },
      },
    ]),
  ]);

  return {
    totalLeads: leadStats[0]?.totalLeads || 0,
    qualifiedLeads: leadStats[0]?.qualifiedLeads || 0,
    tasksDueToday: taskStats[0]?.tasksDueToday || 0,
    completedTasks: taskStats[0]?.completedTasks || 0,
  };
}
