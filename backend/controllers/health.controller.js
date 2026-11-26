function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: 'NeoOS backend is running!',
    service: 'NeoOS API',
    status: 'healthy'
  });
}

module.exports = { getHealth };
