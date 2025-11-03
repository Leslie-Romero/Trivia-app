import { useState, useEffect } from 'react';
import User from './User';
import styles from './Users.module.css';

function Users(){
    const [users, setUsers] = useState([]);
    useEffect(function(){
        const getUsers = async function(){
            const res = await fetch("http://localhost:3001/users");
            const data = await res.json();
            setUsers(data);
        }
        getUsers();
    }, []);

    return(
        <div className={styles.container}>
            <h1 className={styles.leaderboard}>Users</h1>
            <div>
                {users.map(user=>(<User user={user} key={user._id}></User>))}
            </div>
        </div>
    );
}

export default Users;