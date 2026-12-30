import { useDispatch, useSelector } from 'react-redux'
import { setPageJson } from '../../../redux/actions/Edit'
import { useToast } from '../../hooks/toastProvider'
import { getSaveErrorToastMessage } from './ChakraComponents/utils'

export default function useSaveStructure (pageId) {
  const dispatch = useDispatch()
  const pageJson = useSelector(state => state.edit.pageJson)
  const { generateToast } = useToast()

  return (change, onFailure) => {
    const draft = structuredClone(pageJson)
    if (change(draft) === null) {
      generateToast('error', 'Choose a component before saving.')
      return
    }
    dispatch(setPageJson(pageId, draft, (status, responseBody) => {
      if (status !== 200) {
        onFailure?.()
        generateToast('error', getSaveErrorToastMessage(responseBody))
      }
    }))
  }
}
