import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const BlogList = () => {

    const[article,setArticle] = useState([]) // Здесь будут хранится наши статьи
    const navigate = useNavigate()

    async function fetchArticle() {
        const response = await fetch('/api/blog')
        const data = await response.json()
        console.log('Данные', data);
        
        setArticle(data)
    }

    async function fetchGetOneArticle(id) {        
            navigate(`/blog/${id}`)

    }

    async function fetchDeleteArticle(id) {
        const response = await fetch(`/api/blog/${id}`,{
            method:'DELETE'
        })

        if(response.ok){
            alert("Запись удалена")
            setArticle(article.filter((item) => item.id !== id))
        }
        
    }

    useEffect(() => {

        fetchArticle()

    },[])

    return ( 

       <div className="blogList">
            {article.map(({id, title}) => (
                // 4. Используем круглые скобки () для неявного возврата JSX
                <div key={id} className="blog-preview">
                    <h2>{title}</h2>
                    <button onClick={() => fetchGetOneArticle(id)}>Прочитать полностью</button>
                    <button onClick={() => fetchDeleteArticle(id)}>Удалить запись</button>
                </div>
            ))}
        </div>
      );
}
 
export default BlogList;