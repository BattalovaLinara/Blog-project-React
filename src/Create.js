import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {

    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [author, setAuthor] = useState('John Doe')
    const [isPending, setIsPending] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        const blog = {title, body, author}
        setIsPending(true)

        fetch('http://localhost:8000/posts', {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(blog)
        }).then(() => {
            //console.log('new post was added')
            setIsPending(false)
            setTitle('')
            setBody('')
            setAuthor('John Doe')
            navigate('/')
        })
    }

    return ( 
        <div className="create">
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Post title</label>
                <input type="text" required value={title} onChange={(e)=> setTitle(e.target.value)}/>

                <label htmlFor="">Post content</label>
                <textarea required value={body} onChange={(e)=> setBody(e.target.value)}></textarea>

                <label>Author</label>
                <select value={author} onChange={(e) => setAuthor(e.target.value)}>
                    <option value="john doe">John Doe</option>
                    <option value="mary jane">Mary Jane</option>
                    <option value="tom soyer">Tom Soyer</option>
                </select>

                {isPending && <button disabled>Create Post</button>}
                {!isPending && <button>Create Post</button>}
            </form>        
        </div>
    );
}
 
export default Create;