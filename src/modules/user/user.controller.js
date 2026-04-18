export const profile = (req, res) => {
  const result = profileService(req.query.id)
  return res.status(200).json({ message: "Profile", result })
}

export const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" })
  }

  return res.json({
    message: "File uploaded successfully",
    filePath: `/upload/${req.file.filename}`,
  })
}