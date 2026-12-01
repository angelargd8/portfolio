import styles from "../styles/skills.module.css";
import NavBar from "./navigationbar";
import Slider from './slider';
import React from "react";

function Skills({ showNav = true }){
    const itemsBackend = [
        { 
            image: "/assets/skills/python.svg", 
            title: 'Python',
            href: 'https://www.python.org/',
        },
        { 
            image: '/assets/skills/java.svg', 
            title: 'java', 
            href: 'https://www.java.com/es/',
        },
        
        { 
            image: '/assets/skills/nodejs-icon.svg', 
            title: 'nodejs',
            href: 'https://nodejs.org/es/',
        },
        { 
            image: '/assets/skills/express.svg', 
            title: 'Express',
            href: 'https://expressjs.com/es/',
        },
        
        { 
            image: '/assets/skills/c.svg', 
            title: 'C',
            href: 'https://en.wikipedia.org/wiki/C_(programming_language)',
        },
    ];
    const itemsFront = [
        { 
            image: "/assets/skills/javascript.svg", 
            title: 'JavaScript',
            href: 'https://www.javascript.com/',
        },
        { 
            image: '/assets/skills/css-3.svg', 
            title: 'css', 
            href: 'https://developer.mozilla.org/es/docs/Web/CSS',
        },
        
        { 
            image: '/assets/skills/html-5.svg', 
            title: 'html',
            href: 'https://developer.mozilla.org/es/docs/Web/HTML',
        },
        { 
            image: '/assets/skills/vitejs.svg', 
            title: 'vite+react',
            href: 'https://vitejs.dev/',
        },
        { 
            image: '/assets/skills/react.svg', 
            title: 'React',
            href: 'https://es.reactjs.org/',
        },
        { 
            image: '/assets/skills/nextjs-icon.svg', 
            title: 'nextjs',
            href: 'https://nextjs.org/',
        },
        { 
            image: '/assets/skills/kotlin-icon.svg', 
            title: 'kotlin',
            href: 'https://kotlinlang.org/',
        },
    ];
    const itemsDB = [
        { 
            image: "/assets/skills/postgresql.svg", 
            title: 'postgresql',
        },
        { 
            image: '/assets/skills/mysql-icon.svg', 
            title: 'mysql', 
        },
        
        { 
            image: '/assets/skills/oracle.svg', 
            title: 'oracle',
        },
        { 
            image: '/assets/skills/phpmyadmin.png', 
            title: 'phpmyadmin',
        },
        { 
            image: '/assets/skills/mariadb-icon.svg', 
            title: 'mariaDB',
        },
    ];
    const itemsVG = [
        { 
            image: "/assets/skills/unity.svg", 
            title: 'Unity',
            href: 'http://unity.com/es',
        },
        { 
            image: '/assets/skills/c-sharp.svg', 
            title: 'C#',
            href: 'https://dotnet.microsoft.com/es-es/languages/csharp',
        },
        
        { 
            image: '/assets/skills/lua.svg', 
            title: 'lua',
            href: 'https://www.lua.org/',
        },

    ];
    return(
        <>        
        <div className={styles.ContainerTitle}>
              <h1 className={styles.title}>Skills</h1>
        </div>
        <div className={styles.ContainerSkills}>
            <h2 className={styles.subtitle}>Backend</h2>
            <Slider items = {itemsBackend} />
            
            <h2 className={styles.subtitle}>Frontend</h2>
            <Slider items = {itemsFront} />

            <h2 className={styles.subtitle}>Base de datos</h2>
            <Slider items = {itemsDB} />

            <h2 className={styles.subtitle}>Videojuegos</h2>
            <Slider items = {itemsVG} />

        </div>
        {showNav && <NavBar/>}
        </>
    )
}

export default Skills;
