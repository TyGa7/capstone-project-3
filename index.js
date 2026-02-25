import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));

var posts = [];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts: posts });
});

app.get("/new", (req, res) => {
  res.render("newPost.ejs");
});

app.get("/posts/:slug", (req, res) => {
  const postIndex = posts.findIndex((posts) => posts.slug === req.params.slug);
  res.render("postView.ejs", {
    title: posts[postIndex].title,
    body: posts[postIndex].body,
  });
});

app.post("/create", (req, res) => {
  const newPost = {
    title: req.body["postTitle"],
    body: req.body["postBody"],
    slug: createSlug(req.body["postTitle"]),
  };
  posts.push(newPost);
  res.redirect("/");
});

app.post("/edit", (req, res) => {
  res.render("editPost.ejs", {
    title: req.body["postTitle"],
    body: req.body["postBody"],
  });
});

app.post("/update", (req, res) => {
  const newPost = {
    title: req.body["postTitle"],
    body: req.body["postBody"],
    slug: createSlug(req.body["postTitle"]),
  };

  const postUpdateIndex = posts.findIndex(
    (posts) => posts.title === req.body["postTitleOriginal"],
  );
  posts[postUpdateIndex] = newPost;
  res.redirect("/");
});

app.post("/delete", (req, res) => {
  posts = posts.filter((posts) => posts.title !== req.body["postTitle"]);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}
