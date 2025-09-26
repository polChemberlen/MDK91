import express from "express";
import session from "express-session";
import path from "path";
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { Op } from "sequelize";

import { sequelize } from "./db.js";
import { User, Role } from "./models.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: false
}));

try {
    await sequelize.authenticate();
    console.log('фурычит')
} catch (e) {
    console.log('не фурычит ', e.message)
};

console.log(User === sequelize.models.User);


const u1 = await User.findOne();

const u2 = await User.findAll();

const u3 = await User.findAll({
    where: {
        roleId: { [Op.eq]: 2 },
    }
});

const u4 = await User.findAll({
    where: {
        roleId: { [Op.ne]: 1 },
    }
});

const u5 = await User.findAll({
    where: {
        roleId: { [Op.gt]: 3 },
    }
});


const u6 = await User.findAll({
    where: {
        roleId: { [Op.gte]: 3 },
    }
});

const u7 = await User.findAll({
    where: {
        roleId: { [Op.lt]: 2 },
    }
});

const u8 = await User.findAll({
    where: {
        methodId: { [Op.lte]: 1 },
    }
});


const u9 = await User.findAll({
    where: {
        username: { [Op.like]: "Сергей" },
    }
});

const u10 = await User.findAll({
    where: {
        username: { [Op.notLike]: "Рома" },
    }
});


const u11 = await User.findAll({
    where: {
        username: { [Op.in]: ["Рома", "Антон"] },
    }
});

const u12 = await User.findAll({
    where: {
        username: { [Op.notIn]: ["Рома", "Антон", "Артем", "Арсен"] },
    }
});

const u13 = await User.findAll({
    where: {
        roleId: { [Op.between]: [2, 3] },
    }
});

const u14 = await User.findAll({
    where: {
        roleId: { [Op.notBetween]: [1, 2] },
    }
});

const u15 = await User.findAll({
    where: {
        [Op.and]: [
            { posId: 2 },
            { methodId: 1 }
        ],
    }
});

const u16 = await User.findAll({
    where: {
        [Op.or]: [
            { posId: 2 },
            { methodId: 1 }
        ],
    }
});

const user = await User.findOne({ where: { id: 3 } });
if (user) {
    const updatedUser = await user.update({
        username: 'Даниил'
    });
    // console.log('Обновленный пользователь', updatedUser.toJSON());
}

const [affectedRows] = await User.update(
    { password: 555 },
    {
        where: {
            id: { [Op.gt]: 2 }
        }
    }
);

console.log('Обновление записей:', affectedRows)

const roleDelete = await Role.findOne({ where: { id: 2 } });
if (roleDelete) {
    await roleDelete.destroy();
}

const remainingUsers = await User.findAll();
console.log(remainingUsers);



try {
    app.listen(PORT, () => console.log('порт ' + PORT));
} catch (e) {
    console.log(e.message)
};