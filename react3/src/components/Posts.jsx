import Post from './Post.jsx';
import Tags from './Tags.jsx';
import Tag from './Tag.jsx';

function Posts() {
    const posts = [
  {
    id: 1,
    title: "My First Post",
    author: "John Doe",
    description: "This is my first post.",
    isPublished: true,
        content: "This is the content of my first post.",
        tags: ["React", "JavaScript", "CSS"]
  },
  {
    id: 2,
    title: "JavaScript Basics",
    author: "Menna",
    description: "Learn JavaScript.",
    isPublished: false,
        content: "This is the content of my second post.",
        tags: ["JavaScript", "Programming"]
  },
  {
    id: 3,
    title: "CSS Flexbox",
    author: "Ahmed",
    description: "Learn CSS Flexbox.",
    isPublished: true,
        content: "This is the content of my third post.",
        tags: ["CSS", "Flexbox", "Web Design"]
  }
];
    return(
        <section>
           {posts.map((post)=>(
            <Post key ={post.id} title= {post.title} author={post.author} description={post.description} isPublished={post.isPublished} content={post.content} tags={post.tags} />
           ))}

        </section>
    )
}
export default Posts;
