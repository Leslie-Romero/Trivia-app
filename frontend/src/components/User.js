function User(props){
    return (
        <p style={{ textAlign: 'center' }}>
            {props.user.username}: &nbsp;
            <a href="mailto:{props.user.email}">{props.user.email}</a>
        </p>
    );
}

export default User;