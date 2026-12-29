import admin from "../lib/firebaseAdmin.js";

export default async function handler(req, res) {
  try {
    const db = admin.firestore();

    await db.collection("system").doc("connection").set({
      status: "connected",
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return res.status(200).json({
      success: true,
      message: "NaveenMatka Firebase Connected"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Firebase connection failed"
    });
  }
}
