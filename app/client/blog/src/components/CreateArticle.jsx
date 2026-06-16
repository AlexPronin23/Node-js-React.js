
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 


const CreateArticle = () => {

    const[inputTitle, setInputTitle] = useState('')
    const[inputContent, setInputContent] = useState('')

    const navigate = useNavigate();

       async function fetchCreate(e) {
        // Предотвращаем стандартную отправку формы (перезагрузку страницы)
        if (e) e.preventDefault();
        // Простая валидация
        if (!inputTitle || !inputContent) {
            alert("Заполните все поля!");
            return;
        }
        try {
            const res = await fetch('/api/createArticle/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json' // Важно указать тип контента
                },
                body: JSON.stringify({
                    title: inputTitle,
                    content: inputContent
                })
            });

            if (res.ok) {
                // Очищаем форму после успеха
                setInputTitle('');
                setInputContent('');
                navigate('/blog')
                
            
            }
        } catch (error) {
            console.error('Ошибка сети:', error);
            setStatus('Ошибка соединения с сервером');
        }
    }
    return (
        <form className="form" onSubmit={fetchCreate}>

            <label >Заголовок</label>
            <input value={inputTitle} onChange={(e) => setInputTitle(e.target.value)} type="text" />

           <label >Описание</label>
           <textarea value={inputContent} onChange={(e) => setInputContent(e.target.value)}></textarea>

           <button type="submit">Создать</button>
            
        </form>
    );
}
 
export default CreateArticle;

