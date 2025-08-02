// Write your code here
import {CustomButton, ListElement} from './styledComponents'

const GradientDirection = props => {
  const {directionDetails, activeId} = props
  const {onClickDirectionBtn, onClickColorBtn} = props

  const {directionId, value, displayText} = directionDetails
  const onClickBtn = () => {
    onClickDirectionBtn(value)
    onClickColorBtn(directionId)
  }
  const isActive = activeId === directionId
  return (
    <ListElement>
      <CustomButton type="button" onClick={onClickBtn} value={isActive}>
        {displayText}
      </CustomButton>
    </ListElement>
  )
}

export default GradientDirection
