import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('ORM3_v2', 'postgres', '123', {
    host: 'localhost',
    dialect: 'postgres'
});
