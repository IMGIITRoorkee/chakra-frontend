import React from 'react'
import Box from '@mui/material/Box'
import SvgIcon from '@mui/material/SvgIcon';
import useStyles from './Footer.module.css';
import Typography from '@mui/material/Typography';
import { typography, img_ } from './Footer.module.css'

function Footer_() {
    const classes = useStyles();

    return (
        <Box
            fullWidth
            className={classes.root}
        >
            <Box className={classes.child}>
                <Box
                    className={classes.elem}
                >
                    <svg height="20px" width="20px" viewBox="0 0 20 20">
                        <path d="M2 4H0V18C0 19.1 0.9 20 2 20H16V18H2V4ZM18 0H6C4.9 0 4 0.9 4 2V14C4 15.1 4.9 16 6 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM17 9H7V7H17V9ZM13 13H7V11H13V13ZM17 5H7V3H17V5Z" fill="#324766" />
                    </svg>
                    <Typography variant="h6" component="p" sx={typography}>Guide</Typography>
                </Box>
                <Box
                    className={`${classes.elem} ${classes.elem_}`}
                >
                    <svg height="20px" width="20px" viewBox="0 0 20 20">
                        <path d="M0 10.9286H4.94118V6.07143H0V10.9286ZM0 17H4.94118V12.1429H0V17ZM0 4.85714H4.94118V0H0V4.85714ZM6.17647 10.9286H21V6.07143H6.17647V10.9286ZM6.17647 17H21V12.1429H6.17647V17ZM6.17647 0V4.85714H21V0H6.17647Z" fill="#324766" />

                    </svg>
                    <Typography variant="h6" component="p" sx={typography}>Website</Typography>
                </Box>
                <Box
                    className={`${classes.elem} ${classes.elem_}`}
                >
                    <svg height="20px" width="20px" viewBox="0 0 20 20">
                        <path d="M10.9878 19.9486L1.98 13.0378L0 14.5574L11 23L22 14.5574L20.0078 13.0257L10.9878 19.9486ZM11 16.8852L19.9956 9.97431L22 8.44258L11 0L0 8.44258L1.99222 9.97431L11 16.8852Z" fill="#324766" />

                    </svg>
                    <Typography variant="h6" component="p" sx={typography}>Sitemap</Typography>
                </Box>
            </Box>
            <Box className={`${classes.child} ${classes.child_}`}>
                <SvgIcon className={classes.image}>
                    <path d="M12.5 23L10.6875 21.3455C4.25 15.4921 0 11.6316 0 6.89373C0 3.03324 3.025 0 6.875 0C9.05 0 11.1375 1.01526 12.5 2.61962C13.8625 1.01526 15.95 0 18.125 0C21.975 0 25 3.03324 25 6.89373C25 11.6316 20.75 15.4921 14.3125 21.358L12.5 23Z" fill="#B61818" />
                </SvgIcon>
                <Typography variant="h6" component="p" sx={img_}>Contact IMG</Typography>
            </Box>
        </Box>
    )
}

export default Footer_;
