import { FaReact, FaNodeJs } from 'react-icons/fa'
import {
    SiTypescript,
    SiJavascript,
    SiSass,
    SiBootstrap,
    SiHtml5,
    SiCss3,
    SiMongodb,
    SiPython,
    SiContentful,
    SiStorybook,
    SiEslint,
    SiInsomnia
} from 'react-icons/si'

/* eslint-disable max-len */
export const aboutMeText = 'I am a web developer with 4 years of experience. I work mainly on the front end, but I am comfortable with Java and Node.js back ends and database queries. My years as a project manager taught me to clarify requirements, keep deadlines and speak the client\'s language.'

export const studies = [
    {
        dates: '2021-2022',
        title: 'Front-end Web Developer',
        institution: '"Baltic Institute of Technology"'
    },
    {
        dates: '2000-2005',
        title: 'Bachelor of Economics',
        institution: '"University of Šiauliai"'
    }
]

export const skillItems = [
    { name: 'React', icon: <FaReact /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'SASS', icon: <SiSass /> },
    { name: 'JavaScript', icon: <SiJavascript /> },
    { name: 'CSS', icon: <SiCss3 /> },
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'HTML5', icon: <SiHtml5 /> },
    { name: 'Bootstrap', icon: <SiBootstrap /> },
    { name: 'MongoDB', icon: <SiMongodb /> },
    { name: 'Contentful', icon: <SiContentful /> },
    { name: 'Storybook', icon: <SiStorybook /> },
    { name: 'Python', icon: <SiPython /> }
    // { name: 'Eslint', icon: <SiEslint /> },
    // { name: 'Insomnia', icon: <SiInsomnia /> }
]

export const experiences = [
    {
        dates: '2023-2025',
        title: 'Full-Stack Developer',
        institution: '"UAB iTree Lietuva"',
        experienceDetails: [
            'Built interactive questionnaires with SurveyJS for projects of the National Paying Agency and the Central Electoral Commission of Lithuania',
            'Developed the front-end logic of the questionnaires in JavaScript',
            'Integrated the questionnaires with the Java back end, including database queries that prefill them with data and save the submitted answers'
        ]
    },
    {
        dates: '2022-2023',
        title: 'Junior Developer',
        institution: '"Reaching For Zero"',
        experienceDetails: [
            'Worked on an online questionnaire with user and admin panels, tailored to the client\'s requirements',
            'Built the front end with React components, JavaScript and TypeScript',
            'Worked in a team, using Git and GitHub for version control',
            'Styled responsive layouts for mobile and desktop screens with CSS, SASS and Bootstrap'
        ]
    },
    {
        dates: '2020-2023',
        title: '',
        institution: 'Personal projects at www.stonkus.lt',
        experienceDetails: [
            'Warfarin Dose Calendar - a dose schedule app built with React, Node.js and Bootstrap',
            'Portfolio website - built with React, JavaScript and MUI',
            'Basketball Match Simulator - built with plain JavaScript and Node.js',
            'Flights Crawler - a Python app that collects the cheapest flights from an airline website',
            'Snake AI Turtle - a Python project in which a snake learns to find food through reinforcement learning'

        ]
    },
    {
        dates: '2004-2006, 2017-2022',
        title: 'Project manager',
        institution: '"UAB NIRLITA"',
        experienceDetails: [
            'Designed logistics warehouses, selected equipment and managed its installation',
            'Maintained relationships with business customers',
            'Developed and implemented projects and organized the work of employees',
            'Organized supply from foreign countries and took part in international trade fairs'
        ]
    },
    {
        dates: '2006-2017',
        title: 'Manager',
        institution: '"UAB DIDMAX"',
        experienceDetails: [
            'Managed wholesale trade of sports footwear',
            'Organized sports club activities and advertising campaigns',
            'Worked with business clients'
        ]
    }
]
