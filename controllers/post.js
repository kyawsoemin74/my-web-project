const DB = require('../dbs/post');
const Helper = require("../utils/helper")


const all = async(req, res) => {
       let posts = await DB.find();
    Helper.fMsg(res,"All posts",posts); 
};



const get = async(req, res,next) => {
   let post = await DB.findById(req.params.id).populate("user");
   if (post){
    Helper.fMsg(res,"Single posts",post);
   }else{
    next(new Error("no post with that id sir!"));
   }
};

const post = async(req, res,next) => {
    let result = await new DB(req.body).save();
    Helper.fMsg(res,"Posts Added",result);
};

const patch = async(req, res) => {
    let user = await DB.findById(req.params.id) ;
    if (user){
        await DB.findByIdAndUpdate(user._id, req.body);s
        let retPost = await DB.findById(user._id);
        Helper.fMsg(res, "Post Updated" , retPost);
    
 }  else {
    
       next(new Error( "Error, No user with that id")) 
    };
};

const drop = (req, res) => {
    res.json({ msg: "delet added from Controller" });
};


    
module.exports = {
   all,
   get,
   post,
   patch,
   drop
}; 







