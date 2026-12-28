import React, { useContext } from 'react'
import './styles.scss'
import { Button, Stack, Typography } from '@mui/material'
import { handleClickNav } from '../../../utils/helpers'

const Greetings = ({ homePageContext }) => {
    const handleContactMeButton = useContext(homePageContext)
    const handleClick = (e) => {
        handleContactMeButton(e)
        handleClickNav('resume-page')
    }

    return (
        <>
            <Typography variant="h4" component="h6" sx={{ fontWeight: 'bold' }}>
                Hi, I am Valdas and I am a
                {' '}
                <span className="title--dark">&nbsp;Front-end Developer.</span>
            </Typography>
            <Typography variant="h5" component="h5" mt={2} sx={{ fontSize: '1rem' }}>
                <p>
                    I build web applications with JavaScript, React and TypeScript and connect them to back-end systems.
                    Most recently, at iTree Lietuva, I developed interactive questionnaires for the National Paying Agency and the Central Electoral Commission.
                </p>
                <p>
                    Before programming, I spent more than 15 years managing projects and clients, so I understand the business side too.
                </p>
            </Typography>
            <Stack direction="row" spacing={2} mt={2} justifyContent="center">
                <Button
                    variant="contained"
                    bgcolor="black"
                    onClick={handleClick}
                >
                    Contact me
                </Button>
                <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => handleClickNav('projects')}
                >
                    Check my work
                </Button>
            </Stack>
        </>
    )
}

export default Greetings
