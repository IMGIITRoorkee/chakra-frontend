import React from 'react'
import Box from '@mui/material/Box'
import SvgIcon from '@mui/material/SvgIcon';
import useStyles from '../../../../styles/Footer.module.css';
import Typography from '@mui/material/Typography';
import { typography, footer_img } from '../../../../styles/Footer.module.css.js'
import GuideIcon from '/public/assets/icons/guide.svg'
import HeartIcon from '/public/assets/icons/heart.svg'
import SiteMapIcon from '/public/assets/icons/sitemap.svg'
import WebsiteIcon from '/public/assets/icons/website.svg'

function Footer_() {
    const classes = useStyles();
    console.log(GuideIcon);
    return (
        <Box
            fullWidth
            className={classes.footer_container}
        >
            <Box className={classes.footer_child}>
                <Box
                    className={classes.footer_gChild}
                >
                    <GuideIcon width={20} height={20} />
                    <Typography variant="h6" component="p" sx={typography}>Guide</Typography>
                </Box>
                <Box
                    className={`${classes.footer_gChild} ${classes.footer_gChild_}`}
                >
                    <WebsiteIcon width={21} height={17} />
                    <Typography variant="h6" component="p" sx={typography}>Website</Typography>
                </Box>
                <Box
                    className={`${classes.footer_gChild} ${classes.footer_gChild_}`}
                >
                    <SiteMapIcon width={22} height={23} />
                    <Typography variant="h6" component="p" sx={typography}>Sitemap</Typography>
                </Box>
            </Box>
            <Box className={`${classes.footer_child} ${classes.footer_child_}`}>
                <HeartIcon width={25} height={23} />
                <Typography variant="h6" component="p" sx={footer_img}>Contact IMG</Typography>
            </Box>
        </Box>
    )
}

export default Footer_;
