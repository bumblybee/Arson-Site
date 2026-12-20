const { logger } = require("../handlers/logger");
const { Recipe } = require("../models");
const authService = require("../services/authService");

exports.getRecipes = async (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);
  const recipes = await Recipe.find({ isDeleted: false }).sort({ date: -1 });

  res.render("recipes", { recipes, auth });
};

exports.getRecipe = async (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);
  const id = req.params.id;

  {
    const recipe = await Recipe.findOne({ _id: id });
    if (recipe) {
      const title = recipe.title;
      const content1 = recipe.content1;
      const content2 = recipe.content2;
      const content3 = recipe.content3;
      const date = recipe.date;
      const submittedBy = recipe.submittedBy;
      const images = recipe.images;

      res.render("recipe", {
        id: recipe._id,
        title,
        content1,
        content2,
        content3,
        date,
        submittedBy,
        images,
        auth,
      });
    }
  }
};

exports.getComposeRecipe = (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);
  res.render("auth/composeRecipe", { auth });
};

exports.composeRecipe = async (req, res) => {
  const newRecipe = new Recipe({
    title: req.body.title,
    date: req.body.date,
    content1: req.body.content1,
    content2: req.body.content2,
    content3: req.body.content3,
    submittedBy: req.body.submittedBy,
    comment: req.body.comment,
    images: req.files,
  });

  await newRecipe.save();
  setTimeout(() => {
    res.redirect("/recipes");
  }, 2000);
};

exports.getEditRecipeForm = async (req, res) => {
  const id = req.params.id;
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);

  {
    const recipe = await Recipe.findOne({ _id: id });

    if (recipe) {
      res.render("auth/editRecipeForm", {
        id: recipe._id,
        title: recipe.title,
        date: recipe.date,
        content1: recipe.content1,
        content2: recipe.content2,
        content3: recipe.content3,
        submittedBy: recipe.submittedBy,
        comment: recipe.comment,
        images: recipe.images,
        auth,
      });
    } else {
      console.log("something went wrong");
    }
  }
};

exports.editRecipe = async (req, res) => {
  const id = req.params.id;

  await Recipe.updateOne(
    { _id: id },
    {
      title: req.body.title,
      date: req.body.date,
      content1: req.body.content1,
      content2: req.body.content2,
      content3: req.body.content3,
      submittedBy: req.body.submittedBy,
      comment: req.body.comment,
    }
  );

  setTimeout(() => {
    res.redirect(`/recipes/${id}`);
  }, 2000);
};

exports.deleteRecipe = async (req, res) => {
  const id = req.params.id;
  await Recipe.updateOne({ _id: id }, { isDeleted: true });

  setTimeout(() => {
    res.redirect(`/recipes`);
  }, 1500);
};
