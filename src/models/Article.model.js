import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Thought from "./Thought.model.js";

const Article = sequelize.define("Article", {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT("long"),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM(
            "DRAFT",
            "PUBLISHED",
            "REEL_GENERATED",
            "VIDEO_GENERATED",
            "IMAGE_GENERATED"
        ),
        defaultValue: "DRAFT",
    },
    thought_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
    },
});

Thought.hasMany(Article, { foreignKey: "thought_id" });
Article.belongsTo(Thought, { foreignKey: "thought_id" });

export default Article;
