import { useState } from "react";

function TodoList() {

    const [items, setItems] = useState([
        { id: 1, task: 'Learn React' },
        { id: 2, task: 'Build a Todo App' },
        { id: 3, task: 'Master React Hooks' }
    ]);


    const addItem = () => {
        const newItem = {
            id: Date.now(),
            task: "new item"+ Date.now()
        }

            setItems([...items, newItem]);
    }
    
    const removeItem = (id) =>{
        setItems(items.filter((x) => x.id !== id));

    }


    return(
        <div>
            <h1>Todo List</h1>
                <ul>
                    {
                        items.map((x) =>{
                            return (
                                    <li key={x.id}>{x.task} |  <button onClick={() => removeItem(x.id)}> Delete </button></li>
                            )
                        })
                    }
                    <button onClick={addItem}> Add Item </button>
                </ul>
        </div>
    )
}

export default TodoList;