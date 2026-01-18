const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");
const jwtService = require("../lib/jwt.service");

module.exports = {
    async REGISTER(req, res){
        try{
            let newUser = req.body;
            let users = await readDb("users");
            
            let checkUser = users.some(user => user.email == newUser.email);
            if(checkUser) throw new ClientError("User already exists", 400);

            newUser = {
                id: users.length ? users.at(-1).id + 1 : 1,
                ...newUser,
                createdAt: new Date().toLocaleString()
            };

            users.push(newUser);
            await writeDb("users", users);

            let accessToken = jwtService.createToken({user_id: newUser.id})

            return res.status(201).json({message: "User successfully registered", status: 201, accessToken});
        }catch(err){
            return globalError(err, res);
        }
    },
    async LOGIN(req, res){
        try{
            let user = req.body;
            
            let users = await readDb("users");
            
            let findUser = users.find(u => u.email == user.email);
            if(!findUser) throw new ClientError(`User not found`, 404);
            
            if(user.password != findUser.password) throw new ClientError(`User not found`, 404);

            let accessToken = jwtService.createToken({user_id: findUser.id})

            return res.json({message: "User successfully logged in", status: 201, accessToken});
        }catch(err){
            return globalError(err, res);
        }
    },
}