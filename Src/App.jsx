import {useState,useEffect} from 'react';

 function App(){
  const [users,setUsers] = useState([]);
  const [search,setSearch] = useState("");

  useEffect(()=>{fetch("https://jsonplaceholder.typicode.com/users").then(response=> response.json()).then(data=>setUsers(data))},[]);


const filteredUsers=users.filter(user=>user.name.toLowerCase().includes(search.toLowerCase()));



  return(
    <div className="container">
      <h1>Api Fetch</h1>

      <input type="text"  placeholder="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
      <div className="user-grid">{
        filteredUsers.map(user=>(
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
       ) )}</div>
    </div>

  );

};

export default App;
