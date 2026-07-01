import { useState } from "react";
import WsUtil from "../../util/WsUtil"

export default function(){
  let [name,setName] = useState<string>('');
  let [pswd,setPswd] = useState<string>('');

  return ( 
    <div>
      <div>
        <div>username:<input onChange={(event)=>setName(event.target.value)} value={name}/></div>
        <div>pswd:<input  onChange={(event)=>setPswd(event.target.value)} value={pswd} /></div>

      </div>
      <div style={{
        gap:'10px',
        display:'flex'
      }}>
        <button onClick={async ()=>{
          let wsUtil = WsUtil.get();
          let result = await wsUtil.post('/test/testControl',{aa:1});
          console.log(result);
        }}>发送ws</button>

        <button onClick={async ()=>{
          let wsUtil = WsUtil.get();
          let result = await wsUtil.post('/dnd/testAdmin/TestAdmin',{aa:1});
          console.log(result);
        }}>testAdmin</button>

        <button onClick={async ()=>{
          let wsUtil = WsUtil.get();
          let result = await wsUtil.post('/free/regUsers',{userName: name,pswd});
          console.log(result);
        }}>regUser</button>
      </div>
    </div>
  )
}