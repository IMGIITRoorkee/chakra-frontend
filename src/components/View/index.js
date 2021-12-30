import { viewData } from "./viewData";
import HtmlParser from "react-html-parser";
import { Box, Typography, Button } from "@material-ui/core";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import ArrowForwardIosIcon from "@material-ui/icons/ArrowForwardIos";
import InsertLinkIcon from '@material-ui/icons/InsertLink';
import useStyles from "./viewComp.module.css";
import LaptopIcon from '@material-ui/icons/Laptop';
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid';
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import {fetchData} from "../../../redux/actions/View/index";

function ViewComp({ userData, fetchData }) {
  useEffect(() => {
    fetchData()
  }, [])
  const viewStyles = useStyles();
  return (
    <Box className={viewStyles.view}>
      <Box className={viewStyles.titleBlock}>
        <Box className={viewStyles.titleLeft}>
          <ArrowBackIcon className={viewStyles.arrowBack} />
          <span className={viewStyles.space1} />
          <Box className={viewStyles.titleGroup}>
            <Typography className={viewStyles.specialNode}>{viewData.specialNode}</Typography>
            <ArrowForwardIosIcon className={viewStyles.arrowFront} />
            <Typography className={viewStyles.parentNode}>{viewData.parentNode}</Typography>
            <ArrowForwardIosIcon className={viewStyles.arrowFront} />
            <Typography className={viewStyles.pageTitle}>{viewData.pageTitle}</Typography>
          </Box>
        </Box>
        <Box className={viewStyles.titleRight}>
            <InsertLinkIcon className={viewStyles.arrowFront}/>
            <span className={viewStyles.space2} />
            <Typography className={viewStyles.pageLink}>{viewData.pageLink}</Typography>
        </Box>
      </Box>

      <Box className={viewStyles.editBlock}>
          <Box className={viewStyles.displayMode}>
            <LaptopIcon className={viewStyles.laptop}/>
            <TabletAndroidIcon className={viewStyles.tab}/>
            <PhoneAndroidIcon className={viewStyles.phone}/>
          </Box>
          <Box className={viewStyles.buttons}>
          <Button className={viewStyles.button1} variant="contained">
            <Typography
              className={viewStyles.button1Text}
              sx="typography"
              component="div"
            >
              Back to edit mode
            </Typography>
          </Button>

          <Button className={viewStyles.button2} variant="contained">
            <Typography
              className={viewStyles.button2Text}
              sx="typography"
              component="div"
            >
              Publish
            </Typography>
          </Button>
          </Box>
          
        
      </Box>

      <Box className={viewStyles.htmlParser}>{HtmlParser(userData.data)}</Box>
    </Box>
  );
}

const mapStateToProps = state => {
  console.log(state)
  return {
    userData: state.view
  }
}

const mapDispatchToProps = dispatch => {
  return {
    fetchData: () => dispatch(fetchData())
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewComp);