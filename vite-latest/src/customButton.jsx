

function CustomButton(){
    return(
        <button onClick={()=>handleClick()}>Like</button>    )
}

function handleClick(){
    alert("You clicked the button!");
}

export default CustomButton;