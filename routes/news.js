const express = require("express");
const router = express.Router();
const { upload } = require("../middleware/fileUpload");
const { isAuth } = require("../middleware/isAuth");
const { catchErrors } = require("../handlers/errorHandlers");
const newsController = require("../controllers/newsController");

router.get("/compose", isAuth, newsController.getComposeNews);

router.post(
  "/compose",
  upload,
  isAuth,
  catchErrors(newsController.composeNews)
);

router.get("/edit/:id", isAuth, catchErrors(newsController.getEditNewsForm));

router.post("/edit/:id", isAuth, catchErrors(newsController.editNews));

router.get("/:id", catchErrors(newsController.getNewsPost));

router.get("/", catchErrors(newsController.getNews));

router.post("/delete/:id", isAuth, catchErrors(newsController.deleteNewsPost));

module.exports = router;
