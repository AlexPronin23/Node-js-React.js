import { Link,Outlet} from 'react-router-dom';
const Blog = () => {
    return ( <>

    <h1>Blog</h1>

    <Link to={'/blog/create'}>Создать статью</Link>

    <div className="blogContent">
        <Outlet/>
    </div>
        
    </>  );
}
 
export default Blog;