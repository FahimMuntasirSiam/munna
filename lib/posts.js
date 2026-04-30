import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'posts.json');

export function getAllPosts() {
  try {
    const fileContents = fs.readFileSync(dataPath, 'utf8');
    const posts = JSON.parse(fileContents);
    return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    return [];
  }
}

export function getPostBySlug(slug) {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug) || null;
}

export function savePost(post) {
  const posts = getAllPosts();
  posts.push(post);
  fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), 'utf8');
}
