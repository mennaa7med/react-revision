function Post({children , title , author = "Anonymous" , description}){
    return(
       <article>
        <h2>{title}</h2>
        <h3>{author}</h3>
        <p>{description}</p>
        {children}
       </article>
    )
}
export default Post;
