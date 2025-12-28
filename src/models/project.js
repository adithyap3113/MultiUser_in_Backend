const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user");

const Project = sequelize.define("Project", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  }
});

// Owner relation
User.hasMany(Project, { foreignKey: "ownerId" });
Project.belongsTo(User, { as: "owner", foreignKey: "ownerId" });

// Collaborators relation (Many-to-Many)
Project.belongsToMany(User, { through: "ProjectUsers" });
User.belongsToMany(Project, { through: "ProjectUsers" });

module.exports = Project;
