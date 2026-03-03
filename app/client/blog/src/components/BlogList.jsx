import { useEffect, useState } from "react";

const BlogList = () => {

    const[article,setArticle] = useState([]) // Здесь будут хранится наши статьи

    async function fetchArticle() {
        const response = await fetch('/api/blog')
        const data = await response.json()
        console.log('Данные', data);
        
        setArticle(data)
    }

    useEffect(() => {

        fetchArticle()

    },[])

    return ( 

       <div className="blogList">
            {article.map(({id, title, content}) => (
                // 4. Используем круглые скобки () для неявного возврата JSX
                <div key={id} className="blog-preview">
                    <h2>{title}</h2>
                    <p>{content}</p>
                </div>
            ))}
        </div>
      );
}
 
export default BlogList;