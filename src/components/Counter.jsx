import useCounterStore from '../store/useCounterStore'

function Counter() {
  // TODO: useCounterStore에서 count, increase, decrease, reset을 가져오세요
  const { /* 빈칸 */ } = useCounterStore()

  return (
    <div>
      <h2>{count}</h2>
      {/* TODO: 각 버튼에 맞는 함수를 연결하세요 */}
      <button onClick={/* 빈칸 */}>증가</button>
      <button onClick={/* 빈칸 */}>초기화</button>
      <button onClick={/* 빈칸 */}>감소</button>
    </div>
  )
}

export default Counter