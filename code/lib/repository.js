import { getCollection } from "@/lib/database";

export async function findUserByLogin(login) {
  const users = await getCollection("users");
  return users.findOne({ login });
}

export async function createUser(data) {
  const users = await getCollection("users");
  const document = {
    ...data,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  };
  const result = await users.insertOne(document);
  return { ...document, _id: result.insertedId };
}

export async function touchUser(login) {
  const users = await getCollection("users");
  await users.updateOne(
    { login },
    { $set: { lastLogin: new Date().toISOString() } }
  );
}

export async function listReports(userId) {
  const reports = await getCollection("reports");
  return reports.find({ user: userId }).sort({ generatedAt: -1 }).toArray();
}

export async function insertReport(data) {
  const reports = await getCollection("reports");
  const existing = await reports.findOne({
    user: data.user,
    login: data.login,
  });

  if (existing) return { ok: false, reason: "duplicate" };

  await reports.insertOne({
    ...data,
    generatedAt: data.generatedAt || new Date().toISOString(),
  });

  return { ok: true };
}

export async function deleteReport(userId, id) {
  if (!id) return false;

  const reports = await getCollection("reports");
  const result = await reports.deleteOne({ _id: id, user: userId });
  return result.deletedCount > 0;
}
