const router = require('express').Router();
const controllers = require("../controllers/post");


router.get("/",controllers.all);
router.post("/",controllers.post);

router.route("/:id")
    .get(controllers.get)
    .patch(controllers.patch)
    .delete(controllers.drop);



module.exports = router;