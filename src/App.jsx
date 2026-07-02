import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByAmount, decrementByAmount, reset } from "./app/features/counterSlice";

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.value);
  return (
    <>
    <h1 className="font-bold text-center text-4xl">Namaste Redux</h1>
    <h1 className="font-bold m-4 text-blue-400 text-center text-2xl">Counter Example using redux</h1>

    <div id="container" className="p-4 m-4 border-blue-800">
      <h1 className="font-bold text-xl text-black ">Count : {count}</h1>

      <button
       className="p-4 m-4 bg-green-300 rounded-3xl font-bold hover:bg-green-500 hover:shadow-black"
       onClick={()=>{
          dispatch(increment())
       }}
       >Increment</button>
      <button
      className="p-4 m-4 bg-red-300 rounded-3xl font-bold hover:bg-red-500 hover:shadow-black"
      onClick={()=>{
        dispatch(decrement())
       }}
      >Decrement</button>
      <button
      className="p-4 m-4 bg-pink-300 rounded-3xl font-bold hover:bg-pink-500 hover:shadow-black"
      onClick={()=>{
        dispatch(incrementByAmount(5))
       }}
      >Increment by Amount 5</button>

      <button
      className="p-4 m-4 bg-pink-300 rounded-3xl font-bold hover:bg-pink-500 hover:shadow-black"
      onClick={()=>{
        dispatch(decrementByAmount(5))
       }}
      >Decrement by Amount 5</button>

      <button
      className="p-4 m-4 bg-yellow-300 rounded-3xl font-bold hover:bg-yellow-500 hover:shadow-black"
      onClick={()=>{
        dispatch(reset(0))
       }}
      >Reset</button>

    </div>


    </>
  )
}

export default App
