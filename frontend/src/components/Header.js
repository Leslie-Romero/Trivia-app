import { useContext } from "react";
import { UserContext } from "../userContext";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header(props) {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{props.title}</h1>
            <nav>
                <ul className={styles.navBar}>
                    <li><Link to='/' className={styles.navElem}>Home</Link></li>
                    <UserContext.Consumer>
                        {context => (
                            context.user ?
                                <>
                                    <li><Link to='/quiz' className={styles.navElem}>Quiz</Link></li>
                                    <li><Link to='/profile' className={styles.navElem}>Profile</Link></li>
                                    <li><Link to='/logout' className={styles.navElem}>Logout</Link></li>
                                </>
                            :
                                <>
                                    <li><Link to='/login' className={styles.navElem}>Login</Link></li>
                                    <li><Link to='/register' className={styles.navElem}>Register</Link></li>
                                </>

                        )}
                    </UserContext.Consumer>
                </ul>
            </nav>
        </header >
    );
}

export default Header;