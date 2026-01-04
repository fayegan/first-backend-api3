export default function handler(req, res) {
  res.status(200).json([
    { id: 1, name: "Fayez", role: "Backend Learner" },
    { id: 2, name: "Alex", role: "Developer" }
  ]);
}
