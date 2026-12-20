const express = require("express");
const router = express.Router();
const { upload } = require("../middleware/fileUpload");
const { isAuth } = require("../middleware/isAuth");
const { catchErrors } = require("../handlers/errorHandlers");
const recipeController = require("../controllers/recipeController");

router.get("/compose", isAuth, recipeController.getComposeRecipe);

router.post(
  "/compose",
  upload,
  isAuth,
  catchErrors(recipeController.composeRecipe)
);

router.get("/edit/:id", isAuth, catchErrors(recipeController.getEditRecipeForm));

router.post("/edit/:id", isAuth, catchErrors(recipeController.editRecipe));

router.get("/:id", catchErrors(recipeController.getRecipe));

router.post("/delete/:id", isAuth, catchErrors(recipeController.deleteRecipe));

router.get("/", catchErrors(recipeController.getRecipes));

module.exports = router;
