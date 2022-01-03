import { previewData } from "./previewData";
import HtmlParser from "react-html-parser";
import { Box, Typography, Button } from "@material-ui/core";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import ArrowForwardIosIcon from "@material-ui/icons/ArrowForwardIos";
import InsertLinkIcon from '@material-ui/icons/InsertLink';
import useStyles from "./viewComp.module.css";
import LaptopIcon from '@material-ui/icons/Laptop';
import TabletAndroidIcon from '@material-ui/icons/TabletAndroid';
import PhoneAndroidIcon from '@material-ui/icons/PhoneAndroid';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import {fetchData} from "../../../redux/actions/Preview/index";

function PreviewComp({ pageData, fetchData, pageId }) {
  useEffect(() => {
    fetchData(pageId)
  }, [])
  const previewStyles = useStyles();

  const [size,setSize]=useState('1600px','0px');
  const laptopview=()=>{
    setSize('1600px')
  }
  const mobileview=()=>{
    setSize('768px')
  }
  const tabletview=()=>{
    setSize('1024px')
  }

  return (
    <Box className={previewStyles.view}>
      <Box className={previewStyles.titleBlock}>
        <Box className={previewStyles.titleLeft}>
          <ArrowBackIcon className={previewStyles.arrowBack} />
          <span className={previewStyles.space1} />
          <Box className={previewStyles.titleGroup}>
            <Typography className={previewStyles.specialNode}>{previewData.specialNode}</Typography>
            <ArrowForwardIosIcon className={previewStyles.arrowFront} />
            <Typography className={previewStyles.parentNode}>{previewData.parentNode}</Typography>
            <ArrowForwardIosIcon className={previewStyles.arrowFront} />
            <Typography className={previewStyles.pageTitle}>{previewData.pageTitle}</Typography>
          </Box>
        </Box>
        <Box className={previewStyles.titleRight}>
            <InsertLinkIcon className={previewStyles.arrowFront}/>
            <span className={previewStyles.space2} />
            <Typography className={previewStyles.pageLink}>{previewData.pageLink}</Typography>
        </Box>
      </Box>

      <Box className={previewStyles.editBlock}>
          <Box className={previewStyles.displayMode}>
            <LaptopIcon className={previewStyles.laptop} onClick={laptopview}/>
            <TabletAndroidIcon className={previewStyles.tab} onClick={tabletview}/>
            <PhoneAndroidIcon className={previewStyles.phone} onClick={mobileview}/>
          </Box>
          <Box className={previewStyles.buttons}>
          <Button className={previewStyles.button1} variant="contained">
            <Typography
              className={previewStyles.button1Text}
              sx="typography"
              component="div"
            >
              Back to edit mode
            </Typography>
          </Button>

          <Button className={previewStyles.button2} variant="contained">
            <Typography
              className={previewStyles.button2Text}
              sx="typography"
              component="div"
            >
              Publish
            </Typography>
          </Button>
          </Box>
          
        
      </Box>

      <Box className={previewStyles.htmlParser}>
        <Box sx={{"width": size}} className={previewStyles.htmlbox}>{HtmlParser(pageData.data)}</Box>
      </Box>
    </Box>
  );
}

const mapStateToProps = state => {
  console.log(state)
  return {
    pageData: state.preview
  }
}

const mapDispatchToProps = dispatch => {
  return {
    fetchData: (pageId) => dispatch(fetchData(pageId))
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PreviewComp);