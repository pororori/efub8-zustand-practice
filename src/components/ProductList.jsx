import styled from 'styled-components'
import useCartStore from '../store/useCartStore'

const products = [
  { id: 1, name: '사과', price: 1000 },
  { id: 2, name: '바나나', price: 1500 },
  { id: 3, name: '포도', price: 3000 },
]

const Wrapper = styled.div`
  margin-bottom: 24px;
`

const Title = styled.h2`
  font-size: 1.4rem;
  color: #333;
  margin-bottom: 16px;
`

const ProductItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 8px;
  background-color: #fafafa;
`

const ProductName = styled.span`
  font-size: 1rem;
  color: #333;
`

const Button = styled.button`
  padding: 6px 16px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  background-color: ${({ inCart }) => inCart ? '#e25c5c' : '#4a90e2'};
  color: white;

  &:hover {
    opacity: 0.85;
  }
`

function ProductList() {
  const { cartItems, addItem, removeItem } = useCartStore()

  const isInCart = (id) => cartItems.some((item) => item.id === id)

  return (
    <Wrapper>
      <Title>🛍️ 상품 목록</Title>
      {products.map((product) => (
        <ProductItem key={product.id}>
          <ProductName>{product.name} - {product.price}원</ProductName>
          {isInCart(product.id) ? (
            <Button inCart onClick={() => removeItem(product.id)}>빼기</Button>
          ) : (
            <Button onClick={() => addItem(product)}>담기</Button>
          )}
        </ProductItem>
      ))}
    </Wrapper>
  )
}

export default ProductList