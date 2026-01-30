import Article from "../models/Article.model.js";

export const createArticle = async (req, res) => {
    const article = await Article.create(req.body);
    res.status(201).json(article);
};

export const getArticles = async (req, res) => {
    const articles = await Article.findAll({
        order: [['updatedAt', 'DESC']],
    });
    res.json(articles);
};

export const getArticleById = async (req, res) => {
    const article = await Article.findByPk(req.params.id);
    res.json(article);
};

export const updateArticle = async (req, res) => {
    await Article.update(req.body, {
        where: { id: req.params.id },
    });
    res.json({ message: "Updated successfully" });
};

export const deleteArticle = async (req, res) => {
    await Article.destroy({
        where: { id: req.params.id },
    });
    res.json({ message: "Deleted successfully" });
};
