const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service')
const postmodel = require('./models/post.model')


const app = express()
app.use(express.json());

const upload = multer({
    storage: multer.memoryStorage()
})

app.post("/create_post", upload.single("image"), async (req, res) => {
    console.log("Body:", req.body);
    console.log("File:", req.file);

    if (!req.file) {
        return res.status(400).json({ error: "No image file uploaded" });
    }

    try {
        const result = await uploadFile(req.file.buffer);
        const post = await postmodel.create({
            image: result,
            caption: req.body.caption,
        })
        return res.status(201).json({
            message: "Post created", post
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error during file upload" });
    }
})

app.get("/posts", async (req, res) => {
    try {
        const posts = await postmodel.find();
        return res.status(200).json({
            message: "all posts",
            posts: posts
        })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ error: "Internal Server Error" });
    }
})

module.exports = app;