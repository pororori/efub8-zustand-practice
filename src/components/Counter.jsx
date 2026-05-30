import styled from 'styled-components'
import useCounterStore from '../store/useCounterStore'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`

const Title = styled.h2`
  font-size: 1.4rem;
  color: #333;
`

const Count = styled.p`
  font-size: 3rem;
  font-weight: bold;
  color: #4a90e2;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`

const Button = styled.button`
  padding: 8px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  background-color: ${({ variant }) =>
    variant === 'increase' ? '#4a90e2' :
    variant === 'decrease' ? '#e25c5c' :
    '#aaa'};
  color: white;

  &:hover {
    opacity: 0.85;
  }
`

function Counter() {
  const { count, increase, decrease, reset } = useCounterStore()

  return (
    <Wrapper>
      <Title>🔢 Counter</Title>
      <Count>{count}</Count>
      <ButtonGroup>
        <Button variant="increase" onClick={increase}>증가</Button>
        <Button variant="reset" onClick={reset}>초기화</Button>
        <Button variant="decrease" onClick={decrease}>감소</Button>
      </ButtonGroup>
    </Wrapper>
  )
}

export default Counter