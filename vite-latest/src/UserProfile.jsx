import {useState} from 'react';

function UserProfile()
{

    const [user, setUser] = useState({

        name: "Alice",
        age: 25,
        location: "New York",
        email:"alice@example.com",
        address: {
            street: "123 Main St",
            city: "New York",
            country: "USA"  
        }
    })

    const updateName = () =>{

        setUser({
            ...user,
            name: "Bob"
        })
    }

    const updateAge = () =>{

        setUser({
            age: user.age + 5
        })
    }

    const updateNameAndAge = () =>{
        setUser({
            ...user,
            name: "Charlie",
            age: user.age + 10
        })
    }

    const updateCity = () =>{
        setUser({
            ...user,
            address: {
                ...user.address,
                city: "Los Angeles"
            }
        })
    }



    return(
        <div>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Location: {user.location}</p>
            <p>Street: {user.address.street} | City: {user.address.city} | Country: {user.address.country}</p> 
            <p>Email: {user.email}</p>
            <button onClick={updateName}>Change Name to Bob</button>
            <button onClick={updateAge}>Change Age to 30</button>
            <button onClick={updateNameAndAge}>Change Name and Age </button>
            <button onClick={updateCity}>Change City to Los Angeles </button>
        </div>
    )
}

export default UserProfile;