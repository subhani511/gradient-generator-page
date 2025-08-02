// Write your code here
import {Component} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'
import {
  CustomContainer,
  Heading,
  UnorderedList,
  CustomButton,
  ColorPickerContainer,
  CustomInputAndColorContainer,
  Description,
  ColorValue,
  CustomInput,
  ResponsiveContainer,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    activeId: gradientDirectionsList[0].directionId,
    directionInput: gradientDirectionsList[0].value,
    color1: '#8ae323',
    color2: '#014f7b',
    gradientValue: `to ${gradientDirectionsList[0].value}, #8ae323, #014f7b`,
  }

  onChangeColor1 = event => {
    this.setState({color1: event.target.value})
  }

  onChangeColor2 = event => {
    this.setState({color2: event.target.value})
  }

  onClickColorBtn = id => {
    this.setState({activeId: id})
  }

  onClickDirectionBtn = value => {
    this.setState({directionInput: value})
  }

  onClickGenerate = () => {
    const {color1, color2, directionInput} = this.state
    this.setState({
      gradientValue: `to ${directionInput}, ${color1}, ${color2}`,
    })
  }

  render() {
    const {activeId, color1, color2, gradientValue} = this.state
    console.log(gradientValue)
    return (
      <CustomContainer
        data-testid="gradientGenerator"
        gradientValue={gradientValue}
      >
        <ResponsiveContainer>
          <Heading>Generate a CSS Color Gradient</Heading>
          <Description>Choose Direction</Description>
          <UnorderedList>
            {gradientDirectionsList.map(eachDire => (
              <GradientDirectionItem
                key={eachDire.directionId}
                directionDetails={eachDire}
                onClickDirectionBtn={this.onClickDirectionBtn}
                onClickColorBtn={this.onClickColorBtn}
                activeId={activeId}
              />
            ))}
          </UnorderedList>
          <Description>Pick the Colors</Description>
          <ColorPickerContainer>
            <CustomInputAndColorContainer>
              <ColorValue>{color1}</ColorValue>
              <CustomInput
                onChange={this.onChangeColor1}
                value={color1}
                type="color"
              />
            </CustomInputAndColorContainer>
            <CustomInputAndColorContainer>
              <ColorValue>{color2}</ColorValue>
              <CustomInput
                onChange={this.onChangeColor2}
                value={color2}
                type="color"
              />
            </CustomInputAndColorContainer>
          </ColorPickerContainer>
          <CustomButton type="button" onClick={this.onClickGenerate}>
            Generate
          </CustomButton>
        </ResponsiveContainer>
      </CustomContainer>
    )
  }
}

export default GradientGenerator
