const fs = require("fs/promises");
const path = require("path");

const postsPath = path.join(__dirname, "../posts.json");

async function readPosts() {
    const data = await fs.readFile(postsPath, "utf-8");
    return JSON.parse(data);
}

async function writePosts(posts) {
    await fs.writeFile(postsPath, JSON.stringify(posts, null, 2));
}

async function createPost(post) {
    const posts = await readPosts();
    const newId = posts.length
        ? Math.max(...posts.map((post) => post.id)) + 1
        : 1;
    const newPost = {
        id: newId,
        ...post,
    };
    posts.push(newPost);
    await writePosts(posts);

    return newPost;
}

async function getPosts() {
    const posts = await readPosts();
    return posts;
}

async function getPostById(id) {
    const posts = await readPosts();

    const post = posts.find((post) => post.id === Number(id));

    return post;
}

async function updatePostById(id, updatedData) {
    const posts = await readPosts();

    const postIndex = posts.findIndex((post) => post.id === Number(id));

    if (postIndex === -1) {
        return null;
    }

    posts[postIndex] = {
        ...posts[postIndex],
        ...updatedData,
        id: posts[postIndex].id,
    };
    await writePosts(posts);

    return posts[postIndex];
}

async function deletePostById(id) {
    const posts = await readPosts();

    const postIndex = posts.findIndex((post) => post.id === Number(id));

    if (postIndex === -1) {
        return null;
    }

    const deletedPost = posts.splice(postIndex, 1)[0];

    await writePosts(posts);

    return deletedPost;
}

module.exports = {
    createPost,
    getPosts,
    getPostById,
    updatePostById,
    deletePostById,
};
