import makeStyles from '@mui/styles/makeStyles';
import { colors } from './colors.module.css'

export const typography = {
    fontWeight: 400,
    fontFamily: 'Lato',
    fontSize: 16,
    marginLeft: 2
}
export const footer_img = {
    ...typography,
    color: colors.img,
}

const useStyles = makeStyles({
    footer_container: {
        background: colors.footer,
        fontFamily: 'Lato',
        fontSize: 16,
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
    footer_child: {
        display: "flex",
        alignItems: "center",
    },
    footer_child_: {
        marginRight: 60
    },
    footer_gChild: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginLeft: 60,
    },
    footer_gChild_: {
        marginLeft: 40,
    }
});

export default useStyles;