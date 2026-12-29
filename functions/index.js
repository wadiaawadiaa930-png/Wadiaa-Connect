const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();

exports.wadiaaAdminApi = onRequest({ cors: true, region: "us-central1" }, async (req, res) => {
  try {
    if (req.method === "GET") {
      const snap = await db.collection("students").get();
      const students = snap.docs.map((d) => {
        const data = d.data() || {};
        const fullName =
          data.fullName ||
          [data.firstName, data.lastName].filter(Boolean).join(" ").trim() ||
          data.email ||
          d.id;
        return {
          id: d.id,
          name: fullName,
          pin: data.teacherPin || data.pin || data.classNum || "—",
          amountDzd: Number(data.amountDzd ?? data.dueAmountDzd ?? data.balanceDzd ?? 0) || 0,
          enabled: data.enabled !== false && data.accountStatus !== "suspended"
        };
      });
      return res.status(200).json({ count: students.length, students });
    }

    if (req.method === "POST") {
      const { action, id } = req.body || {};
      if (!id || !action) {
        return res.status(400).json({ error: "بيانات ناقصة" });
      }

      const ref = db.collection("students").doc(String(id));

      if (action === "activate") {
        await ref.update({
          enabled: true,
          isActive: true,
          subscriptionSuspended: false,
          accountStatus: "active",
          updatedAt: FieldValue.serverTimestamp()
        });
        return res.status(200).json({ ok: true });
      }

      if (action === "suspend") {
        await ref.update({
          enabled: false,
          isActive: false,
          subscriptionSuspended: true,
          accountStatus: "suspended",
          updatedAt: FieldValue.serverTimestamp()
        });
        return res.status(200).json({ ok: true });
      }

      if (action === "delete") {
        await ref.delete();
        return res.status(200).json({ ok: true });
      }

      return res.status(400).json({ error: "إجراء غير معروف" });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({ error: err.message || "خطأ في الخادم" });
  }
});
