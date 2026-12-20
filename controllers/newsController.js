const { News } = require("../models");
const authService = require("../services/authService");
const { logger } = require("../handlers/logger");

exports.getNews = async (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);
  const posts = await News.find({ isDeleted: false }).sort({ date: -1 });

  res.render("news", { posts, auth });
};

exports.getNewsPost = async (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);
  const postId = req.params.id;
  {
    const post = await News.findOne({ _id: postId });
    if (post) {
      const title = post.title;
      const content1 = post.content1;
      const content2 = post.content2;
      const content3 = post.content3;
      const date = post.date;
      const images = post.images;

      res.render("newsPost", {
        id: post._id,
        title,
        content1,
        content2,
        content3,
        date,
        images,
        auth,
      });
    } else {
      console.log("something went wrong");
    }
  }
};

exports.getComposeNews = (req, res) => {
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);

  res.render("auth/composeNews", { auth });
};

exports.composeNews = async (req, res) => {
  const newPost = new News({
    title: req.body.title,
    date: req.body.date,
    content1: req.body.content1,
    content2: req.body.content2,
    content3: req.body.content3,
    submittedBy: req.body.submittedBy,
    comment: req.body.comment,
    images: req.files,
  });

  // logger.info(`News post - ${title}`);

  await newPost.save();

  setTimeout(() => {
    res.redirect("/news");
  }, 2000);
};

exports.getEditNewsForm = async (req, res) => {
  const id = req.params.id;
  const { auth } = authService.checkAuth(req.cookies["_PAS"]);

  {
    const post = await News.findOne({ _id: id });
    if (post) {
      res.render("auth/editNewsForm", {
        id: post._id,
        title: post.title,
        content1: post.content1,
        content2: post.content2,
        content3: post.content3,
        comment: post.comment,
        date: post.date,
        images: post.images,
        auth,
      });
    } else {
      console.log("something went wrong");
    }
  }
};

exports.editNews = async (req, res) => {
  const id = req.params.id;

  await News.updateOne(
    { _id: id },
    {
      title: req.body.title,
      date: req.body.date,
      content1: req.body.content1,
      content2: req.body.content2,
      content3: req.body.content3,
      comment: req.body.comment,
    }
  );

  setTimeout(() => {
    res.redirect(`/news/${id}`);
  }, 2000);
};

exports.deleteNewsPost = async (req, res) => {
  const id = req.params.id;
  await News.updateOne({ _id: id }, { isDeleted: true });

  setTimeout(() => {
    res.redirect(`/news`);
  }, 1500);
};
