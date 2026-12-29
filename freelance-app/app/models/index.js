const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.categories = require("./category.model.js")(sequelize, Sequelize);
db.freelancers = require("./freelancer.model.js")(sequelize, Sequelize);
db.clients = require("./client.model.js")(sequelize, Sequelize);
db.projects = require("./project.model.js")(sequelize, Sequelize);
db.skills = require("./skill.model.js")(sequelize, Sequelize);
db.freelancerSkills = require("./freelancer-skill.model.js")(sequelize, Sequelize);
db.proposals = require("./proposal.model.js")(sequelize, Sequelize);

db.categories.hasMany(db.projects, { foreignKey: { name: "categoryId", allowNull: false }, onDelete: "RESTRICT" });
db.projects.belongsTo(db.categories, { foreignKey: { name: "categoryId", allowNull: false }, onDelete: "RESTRICT" });

db.clients.hasMany(db.projects, { foreignKey: { name: "clientId", allowNull: false }, onDelete: "RESTRICT" });
db.projects.belongsTo(db.clients, { foreignKey: { name: "clientId", allowNull: false }, onDelete: "RESTRICT" });

db.freelancers.belongsToMany(db.skills, { through: db.freelancerSkills, foreignKey: "freelancerId", otherKey: "skillId" });
db.skills.belongsToMany(db.freelancers, { through: db.freelancerSkills, foreignKey: "skillId", otherKey: "freelancerId" });

db.projects.belongsToMany(db.freelancers, { through: db.proposals, foreignKey: "projectId", otherKey: "freelancerId" });
db.freelancers.belongsToMany(db.projects, { through: db.proposals, foreignKey: "freelancerId", otherKey: "projectId" });

module.exports = db;
