module.exports = (sequelize, Sequelize) => {
  const Project = sequelize.define("project", {
    title: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    budget: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    publishDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    deadlineDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(500),
      allowNull: true
    }
  });

  return Project;
};
