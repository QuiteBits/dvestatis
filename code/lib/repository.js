import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import AnalysisReport from "@/models/AnalysisReport";

function withStringId(document) {
  if (!document) return null;
  return { ...document, _id: String(document._id) };
}

export async function findUserByLogin(login) {
  await connectDB();
  const user = await User.findOne({ login }).lean();
  return withStringId(user);
}

export async function createUser(data) {
  await connectDB();

  const { login, ...rest } = data;
  const user = await User.findOneAndUpdate(
    { login },
    { $set: { ...rest, lastLogin: rest.lastLogin || new Date() } },
    { upsert: true, new: true, setDefaultsOnInsert: true, lean: true }
  );

  return withStringId(user);
}

export async function touchUser(login) {
  await connectDB();
  await User.updateOne({ login }, { $set: { lastLogin: new Date() } });
}

export async function listReports(userId) {
  await connectDB();

  const reports = await AnalysisReport.find({ user: userId })
    .sort({ generatedAt: -1 })
    .lean();

  return reports.map((report) => ({
    ...report,
    _id: String(report._id),
    user: String(report.user),
  }));
}

export async function insertReport(data) {
  await connectDB();

  const existing = await AnalysisReport.findOne({
    user: data.user,
    login: data.login,
  }).lean();

  if (existing) return { ok: false, reason: "duplicate" };

  await AnalysisReport.create({
    ...data,
    generatedAt: data.generatedAt || new Date(),
  });

  return { ok: true };
}

export async function deleteReport(userId, id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return false;

  await connectDB();
  const result = await AnalysisReport.deleteOne({ _id: id, user: userId });
  return result.deletedCount > 0;
}
