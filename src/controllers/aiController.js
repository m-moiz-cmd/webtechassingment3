exports.getFreeModel = (req, res) => {
  res.status(200).json({
    success: true,
    model: 'free',
    message: `Hello ${req.user.name}, you may use the free AI model.`,
  });
};

exports.getPremiumModel = (req, res) => {
  res.status(200).json({
    success: true,
    model: 'premium',
    message: `Welcome ${req.user.name}, you have premium access to the AI model.`,
    data: {
      prompt: 'Sample premium AI response',
      result: 'Premium AI generation successful.',
    },
  });
};

exports.purgeCache = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Admin cache purge completed successfully.',
  });
};
