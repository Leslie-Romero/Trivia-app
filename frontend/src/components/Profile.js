import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../userContext';
import { Navigate } from 'react-router-dom';
import styles from './Profile.module.css';
import axios from 'axios';

function Profile(){
    const userContext = useContext(UserContext); 
    const [profile, setProfile] = useState({});

    useEffect(function(){
        const getProfile = async function(){
            const res = await fetch("http://localhost:3001/users/profile", {credentials: "include"});
            const data = await res.json();
            setProfile(data);
        }
        getProfile();
    }, []);

    return (
        <>
            <div className={styles.profileContainer}>
                {!userContext.user ? <Navigate replace to="/login" /> : ""}
                <h1 className={styles.profileTitle}>User profile</h1>
                <p className={styles.profileInfo}>Username</p>
                <p className={styles.profileData}>{profile.username}</p>
                <p className={styles.profileInfo}>Email</p>
                <p className={styles.profileData}>{profile.email}</p>
            </div>
        </>
    );
}

export default Profile;