const DB = require('../dbs/user');
const Helper = require("../utils/helper")

const all = async (req, res,net) => {
    let users = await DB.find();
    Helper.fMsg(res,"All Users",users);
};
const add = async(req, res,next) => {
    
    let Usersave = new DB(req.body);
    let result = await Usersave.save();
   
    Helper.fMsg(res,"User Added",result);

};
    
const get = async(req, res,next) => {
    let id =  req.params.id;
    let user = await DB.findById(id);
    Helper.fMsg(res,"get Users",user);
};

const patch = async(req, res,next) => {
 let user = await DB.findById(req.params.id) ;
 if (user){
    await DB.findByIdAndUpdate(user._id, req.body);
    let retUser = await DB.findById(user._id);
    Helper.fMsg(res, "Update Updated" , retUser);
    
 }  else {
    
       next(new Error( "Error, No user with that id")) 
    };
 }
  

    


const drop = async(req, res,next) => {
    await DB.findByIdAndDelete(req.params.id);
    Helper.fMsg(res, "Update Updated" );
};


    
module.exports = {
   all,
   get,
   add,
   patch,
   drop
}; 









