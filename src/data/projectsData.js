/* eslint-disable max-len */
export const projects = [
    {
        id: 1,
        title: 'Warfarin Dose Calendar',
        description: 'A calendar app that splits a weekly warfarin dose prescribed by a doctor into a daily schedule, based on the tablets the patient has.',
        imgUrl: '/project-images/warfarin-dose-calendar.png',
        imgAlt: 'Screenshot of Warfarin Dose Calendar',
        tags: ['React', 'NodeJs', 'JavaScript', 'Bootstrap'],
        btnActionTitle: '',
        btnActionUrl: '',
        btnRepoUrl: 'https://github.com/Valdas-Stonkus/warfarin-dose-calendar',
        problem: 'People on long-term warfarin therapy often get a weekly dose from their doctor and have to work out themselves how to split it into days using tablets of different strengths.',
        solution: 'An app where users enter the weekly dose, the period and their tablets, and get a daily calendar that stays as close as possible to the prescribed weekly dose. It does not replace a doctor\'s advice.',
        implementation: 'I built the front end with React and Bootstrap. The dose calculation runs separately, in a REST API I wrote with Node.js. Designing the calculation algorithm and connecting it to the front end was the most challenging part of the project.',
        pictures: [
            {
                img: '/project-images/warfarin-dose-calendar.png',
                title: 'Screenshot of Warfarin Dose Calendar'
            }
        ]

    },
    {
        id: 2,
        title: 'Portfolio',
        description: 'My personal portfolio website. I built the first version in plain JavaScript and later rebuilt it with React.',
        imgUrl: '/project-images/portfolio.png',
        imgAlt: 'Thumbnail of Portfolio website',
        tags: ['React', 'JavaScript', 'MUI'],
        btnActionTitle: '',
        btnActionUrl: '',
        btnRepoUrl: 'https://github.com/Valdas-Stonkus/portfolio-react',
        problem: 'I needed one place where employers can quickly see my experience, my skills and the code I write.',
        solution: 'A two-page website with a project gallery that can be filtered by technology, and an online resume with a PDF version.',
        implementation: 'I used React with MUI components and SASS for styling, and made the layout responsive for mobile and desktop screens.',
        pictures: [
            {
                img: '/project-images/portfolio.png',
                title: 'Portfolio'
            }
        ]

    },
    {
        id: 3,
        title: 'Basketball Match Simulator',
        description: 'A basketball match simulator that you can start, pause, resume and reset. Points are generated randomly as the game time runs.',
        imgUrl: '/project-images/basketball-match-simulator.png',
        imgAlt: 'Basketball arena with a scoreboard.',
        tags: ['JavaScript', 'NodeJs'],
        btnActionTitle: '',
        btnActionUrl: '#',
        btnRepoUrl: 'https://github.com/Valdas-Stonkus/Baskeball-match-simulator',
        problem: 'While studying at the Baltic Institute of Technology, I wanted to apply JavaScript and Node.js in one complete application with both a front end and a back end.',
        solution: 'A match simulator with a plain JavaScript front end and a Node.js and Express back end.',
        implementation: 'I first developed the match engine on the back end with Node.js and Express, then built the user interface with HTML, CSS and JavaScript.',
        pictures: [
            {
                img: '/project-images/basketball-match-simulator.png',
                title: 'Basketball arena with a scoreboard.'
            }
        ]

    },
    {
        id: 4,
        title: 'Flights Crawler',
        description: 'A Python web crawler that collects the cheapest round-trip flight combinations from Nairobi (NBO) to Mombasa (MBA) from the fly540.com website.',
        imgUrl: '/project-images/flight-crawler.png',
        imgAlt: 'App menu in a console window',
        tags: ['Python'],
        btnActionTitle: '',
        btnActionUrl: '#',
        btnRepoUrl: 'https://github.com/Valdas-Stonkus/flights-crawler',
        problem: 'This was a technical task from a company: build a Python application that takes data from a real airline website and returns the lowest-priced flights for the selected dates.',
        solution: 'A console application that crawls the airline website and extracts the cheapest flight combinations.',
        implementation: 'I wrote the crawler in Python. By default, it checks departures 10 and 20 days from the current date with a return 7 days later, and the dates can be changed in the code. The results can be saved to a CSV file.',
        pictures: [
            {
                img: '/project-images/flight-crawler.png',
                title: 'App menu in a console window'
            }
        ]

    },
    {
        id: 5,
        title: 'Snake AI Turtle',
        description: 'An AI snake that learns to find food and grow by itself, using a reinforcement learning algorithm.',
        imgUrl: '/project-images/snake-ai.png',
        imgAlt: 'Snake game grid on a white background.',
        tags: ['Python', 'Reinforcement-Learning'],
        btnActionTitle: '',
        btnActionUrl: '#',
        btnRepoUrl: 'https://github.com/Valdas-Stonkus/snake-ai-inpython-turtle',
        problem: 'I have always been interested in machine learning and wanted to try it in practice on a project of my own.',
        solution: 'A simple snake game in which the player is an AI model that learns from its own attempts.',
        implementation: 'I used Python and the Keras-RL library. I chose reinforcement learning because it suits problems where a program learns by trial and error. After several rounds of tuning, the snake grew to 320 units, which I could not match when playing myself.',
        pictures: [
            {
                img: '/project-images/snake-ai.png',
                title: 'Snake game grid on a white background.'
            }
        ]

    }

]
