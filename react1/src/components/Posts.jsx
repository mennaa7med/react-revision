import Post from './Post.jsx';
function Posts() {
    return (
        <section className="posts">
            <Post>
                <h1>Hello React</h1>
                <p>Learning React</p>
                  </Post>

            <Post>
                <h1>Hello JavaScript</h1>
                <p>Learning JavaScript</p>
            </Post>

            <Post>
                <h1>Hello CSS</h1>
                <p>Learning CSS</p>
            </Post>

        </section>
    )
}
export default Posts;
