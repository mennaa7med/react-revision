import Post from './Post.jsx';
function Posts(){
    return (
<section>
    <Post title="post1" author="menna" description="Learn React">
         <p>Learn React</p>
    </Post>
     <Post title="post2" author="john" description="Learn JS">
         <p>Learn JS</p>
    </Post>
 <Post title="post3" author="jane" description="Learn Bootstrap">
         <p>Learn bootstrap</p>
    </Post>
</section>
    );
}
export default Posts;
