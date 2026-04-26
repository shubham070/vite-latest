function UserDetails({name, isOnline})
{
    return (
        <div>
            <h2>{name}</h2>
            <p>Status: {isOnline ? 'Online' : 'Offline'}</p>
        </div>
    );
}


export default UserDetails;