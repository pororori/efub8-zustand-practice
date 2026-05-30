import styled from 'styled-components'
import useCartStore from '../store/useCartStore'

const Wrapper = styled.div`
  background-color: #f0f4ff;
  border-radius: 12px;
  padding: 20px;
`

const Title = styled.h2`
  font-size: 1.4rem;
  color: #333;
  margin-bottom: 16px;
`

const EmptyText = styled.p`
  color: #aaa;
  text-align: center;
  padding: 20px 0;
`

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: white;
  border-radius: 8px;
  margin-bottom: 8px;
`

const ItemName = styled.span`
  font-size: 1rem;
  color: #333;
`

const Button = styled.button`
  padding: 6px 16px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  background-color: #e25c5c;
  color: white;

  &:hover {
    opacity: 0.85;
  }
`

function Cart() {
  // TODO: useCartStore에서 cartItems, removeItem을 가져오세요
  const { /* 빈칸 */ } = useCartStore()

  return (
    <Wrapper>
      <Title>🛒 장바구니</Title>
      {cartItems.length === 0 ? (
        <EmptyText>장바구니가 비어있어요!</EmptyText>
      ) : (
        cartItems.map((item) => (
          <CartItem key={item.id}>
            <ItemName>{item.name} - {item.price}원</ItemName>
            {/* TODO: 빼기 버튼 클릭 시 removeItem 함수를 연결하세요 */}
            <Button onClick={() => /* 빈칸 */}>빼기</Button>
          </CartItem>
        ))
      )}
    </Wrapper>
  )
}

export default Cart