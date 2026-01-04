export default function handler(req, res) {
  if (req.method === "POST") {
    const user = req.body; // Get data sent by the client
    // For now, just return the data
    res.status(200).json({
      message: "User received successfully!",
      data: user
    });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
