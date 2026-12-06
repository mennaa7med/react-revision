import PostStatus from "./PostStatus";
import Tag from "./Tag.jsx";
function Post({title , author="Anonymous", description, children , isPublished , content , tags}) {
    return(
        <article className="post">
            <h2>{title}</h2>
            <p>By {author}</p>
            <p>{description}</p>
            <p>{content}</p>
            {children}
            <PostStatus isPublished={isPublished} />
            <div className="tags">
                {tags.map((tag) => (
                    <Tag  name={tag} />
                ))}
            </div>
        </article>
    )
}
export default Post;
