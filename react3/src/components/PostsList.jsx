function PostsList(){
  const posts = [
    { id: 1, title: "React Basics", author: "Ahmed" },
    { id: 2, title: "JavaScript", author: "Menna" },
    { id: 3, title: "CSS Flexbox", author: "John" }
  ];
return(
    <div>
     {posts.map((post)=>(
        <div key={post.id}>
            <h2>{post.title}</h2>
            <p>By {post.author}</p>
        </div>
     ))}
    </div>
)
}
export  default PostsList;

