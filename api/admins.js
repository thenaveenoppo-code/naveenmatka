import admin from "../lib/firebaseAdmin.js";

export default async function handler(req, res) {
  res.setHeader("Allow", "GET, POST");

  try {
    const db = admin.firestore();

    if (req.method === "GET") {
      const snapshot = await db.collection("admins").get();

      const admins = snapshot.docs.map((doc) => ({
        uid: doc.id,
        ...doc.data()
      }));

      return res.status(200).json({
        success: true,
        admins
      });
    }

    if (req.method === "POST") {
      return res.status(403).json({
        success: false,
        message: "Admin creation must be done by Super Admin"
      });
    }

    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}
