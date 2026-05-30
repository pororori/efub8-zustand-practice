import styled from 'styled-components'
import Counter from './components/Counter'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

const Wrapper = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: 'Pretendard', sans-serif;
`

const Title = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
  color: #333;
`

const Section = styled.section`
  margin-bottom: 48px;
`

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #eee;
  margin: 40px 0;
`

function App() {
  return (
    <Wrapper>
      <Title>🐻 Zustand 실습</Title>
      <Section>
        <Counter />
      </Section>
      <Divider />
      <Section>
        <ProductList />
        <Cart />
      </Section>
    </Wrapper>
  )
}

export default App