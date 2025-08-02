// Style your elements here
import styled from 'styled-components'

export const CustomButton = styled.button`
  opacity: ${props => (props.value ? 1 : 0.5)};
  color: ${props => (props.value ? '#334155' : '#1e293b')}
  text-align: center
  background-color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  width: 100%;
  border-radius: 6px;
  border: none;
  padding-left: 24px;
  padding-top: 12px;
  padding-bottom: 12px;
  padding-right: 24px;
  margin-bottom: 10px;
  outline: none;
  cursor: pointer;
`

export const ListElement = styled.li`
  width: 49%;
  list-style-type: none;
  @media screen and (min-width: 768px) {
    width: 24%;
  }
`
