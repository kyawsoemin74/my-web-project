const router = require('express').Router();
const controllers = require("../controllers/user");


router.get("/",controllers.all);
router.post("/",controllers.add);

router.route("/:id")
    .get(controllers.get)
    .patch(controllers.patch)
    .delete(controllers.drop);



module.exports = router;