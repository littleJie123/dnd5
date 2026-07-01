import ErrorHandle from "../../components/error/ErrorHandle"

export default function(){
  function createShow(msg:string){
    return function(){
      ErrorHandle.error(msg);
    }
  }
  return (
    <div style={{
      gap:'10px',
      display:'flex'
    }}>
      <button onClick={createShow('aaaaaaaaaaaaaa')}>test1</button>
      <button onClick={createShow('bbbbbbbbbbbbbbbbb')}>test2</button>
    </div>
  )
}