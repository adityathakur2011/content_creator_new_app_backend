import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Thought = sequelize.define("thought", {
    id: {
        type: DataTypes.INTEGER.UNSIGNED, 
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    raw_content: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    structured_content: {
        type: DataTypes.JSON,
    },
    status: {
        type: DataTypes.ENUM("DRAFT", "STRUCTURED", "ARTICLE_GENERATED"),
        defaultValue: "DRAFT",
    },
});

export default Thought;
