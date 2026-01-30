exports.generateArticle = async (req, res) => {
    const { thoughtId } = req.body;

    // Call LLM / Agent Orchestrator here
    // Save article
    res.json({
        message: "Article generation started",
        thoughtId
    });
};

exports.generateReel = async (req, res) => {
    const { articleId } = req.body;
    res.json({ message: "Reel generation started", articleId });
};
