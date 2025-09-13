function Profile(){
    const name="madhu"
    const age=21
    const isStudent=true
    return(
        <div>
            <p>I am profile</p>
            <p>my name is:{name}</p>
            <p> age:{age}</p>
            <p> {isStudent===true?"I am a student":"I am not a student"}</p>
            
        </div>
    )
}
export default Profile