import admin from "../../lib/firebaseAdmin.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { idToken } = req.body || {};

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Login token required"
      });
    }

    const decoded = await admin.auth().verifyIdToken(idToken);

    const userDoc = await admin
      .firestore()
      .collection("admins")
      .doc(decoded.uid)
      .get();

    if (!userDoc.exists || userDoc.data().status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Admin access denied"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      admin: {
        uid: decoded.uid,
        email: decoded.email,
        role: userDoc.data().role,
        markets: userDoc.data().markets || []
      }
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid login token"
    });
  }
}
