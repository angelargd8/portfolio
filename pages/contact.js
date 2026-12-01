import React from "react";
import styles from "../styles/contact.module.css";
import Circles from './circles';
import NavBar from "./navigationbar";


function Contact({ showNav = true }){
    const items = [
        { 
            image: "/assets/linkedin.png", 
            title: 'LinkedIn',
            href: 'https://www.linkedin.com/in/angelargd8/'
        },
        { 
            image: '/assets/github.png', 
            title: 'Github', 
            href: 'https://github.com/angelargd8/' 
        },
        
        { 
            image: '/assets/gmail.png', 
            title: 'gmail',
            href: 'mailto:angelargd8@gmail.com'
        },
        { 
            image: '/assets/instagram.png', 
            title: 'instagram',
            href: 'https://www.instagram.com/angelargd8/'
        },
    ];
    return(
        <>        
        <div className={styles.ContainerContact}>
        
            <div className={styles.Container}>
                <div className={styles.ContainerTitle}>
                    <h1 className={styles.title}>Contact me</h1>
                </div>
                <div className={styles.ContainerObjects}>
                        <Circles items = {items} />
                </div>
            </div>
        </div> 
        {showNav && <NavBar/>}
        </>
    )
}

export default Contact;
