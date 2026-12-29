module.exports = (sequelize, Sequelize) => {
  const Project = sequelize.define("project", {
    title: {
      type: Sequelize.STRING
    },
    budget: {
      type: Sequelize.DECIMAL(10, 2)
    },
    publishDate: {
      type: Sequelize.DATEONLY
    },
    deadlineDate: {
      type: Sequelize.DATEONLY
    },
    status: {
      type: Sequelize.STRING
    }
  });

  return Project;
};
