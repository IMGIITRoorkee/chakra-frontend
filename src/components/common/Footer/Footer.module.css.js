import makeStyles from '@mui/styles/makeStyles';

const colors = {
    footer: '#BAC6D8',
    img: "#677993"
}
export const typography = {
    fontWeight: 400,
    fontFamily: 'Lato',
    fontSize: 16,
    marginLeft: "8px"
}
export const img_ = {
    fontWeight: 400,
    fontFamily: 'Lato',
    fontSize: 16,
    color: colors.img,
    marginLeft: "8px"
}

const useStyles = makeStyles({
    root: {
        background: colors.footer,
        fontFamily: 'Lato',
        fontSize: '16px',
        fontStyle: 'normal',
        fontWeight: 400,
        height: 60,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "absolute",
        bottom: 0
    },
    child: {
        display: "flex",
        alignItems: "center",
    },
    child_: {
        marginRight: 60
    },
    image: {
        "&.css-i4bv87-MuiSvgIcon-root": {
            height: 20,
            width: 20,
            verticalAlign: 'middle'
        }
    },
    elem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginLeft: 60,
    },
    elem_: {
        marginLeft: 40,
    }
});

export default useStyles;