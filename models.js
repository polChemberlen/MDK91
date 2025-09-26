import { sequelize } from "./db.js";
import { DataTypes } from "sequelize";

const User = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        username: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Role = sequelize.define(
    'Role',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        roleValue: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Position = sequelize.define(
    'Position',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        positionValue: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Gender = sequelize.define(
    'Gender',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        genderValue: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Storage_Method = sequelize.define(
    'Storage_Method',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        methodName: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);




User.belongsTo(Role, {
    foreignKey: 'roleId',
    as: 'role',
    onDelete: 'CASCADE'
});
Role.hasMany(User, {
    foreignKey: 'roleId',
    onDelete: 'CASCADE'
});

User.belongsTo(Gender, {
    foreignKey: 'genderId'
});
Gender.hasMany(User, {
    foreignKey: 'genderId',
    as: 'gender'
});

User.belongsTo(Position, {
    foreignKey: 'posId'
});
Position.hasMany(User, {
    foreignKey: 'posId',
    as: 'posotion'
});

User.belongsTo(Storage_Method, {
    foreignKey: 'methodId'
});
Storage_Method.hasMany(User, {
    foreignKey: 'methodId',
    as: 'method'
});

await sequelize.sync({alter: true});


export {
    User,
    Role,
    Position,
    Gender,
    Storage_Method
};