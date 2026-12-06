function PostStatus({isPublished}){
return (
    <div>
        {isPublished ? <span>Published</span> : <span>Not Published</span>}
    </div>
)
}

export default PostStatus;
