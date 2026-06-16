import { useState, useEffect } from "react";
import { useParams,Link} from "react-router-dom";


const Article = () => {
    const {id} = useParams()
    const[data,setData] = useState([])

    async function fetchOne() {

        try {
        const response = await fetch(`/api/blog/${id}`)

        if(response.ok){
            const data = await response.json()
            console.log(data);
            
            setData(data)
        }

        } catch (error) {
            console.error(error);
            
        }

    }

     useEffect(() => {
            fetchOne()
        },[id])

    return ( 

        <div>
            <h1>{data.title}</h1>
            <p>{data.content}</p>
            <Link to={'/blog'}>На главную</Link>
        </div>

    
 );
}
 
export default Article;