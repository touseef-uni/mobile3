import { Button } from "@react-navigation/elements";
import { useState, useEffect } from "react";

const ViewUsers = () => {
const [users, setUsers] = useState([]);




async function fetchUsers() {
  
    const response = await fetch("https://touseef-e1972-default-rtdb.firebaseio.com/User.json");
    const MyData = await response.json();
    const arrayOfData = [];
    for(const key in MyData){
        const userObj ={
            id :MyData.key ,
            Name :MyData[key].Firstname,
            Email :MyData[key].Email,
            Password :MyData[key].Password

  
        }
        arrayOfData.push(userObj);

    }
    setUsers(arrayOfData);
    
    

}
  return (
    <>
      <Button title="View Users"  />
    <FileList 
    data = {users}
    keyExtractor = {(item) => item.id}
    renderItem = {({item}) =>(
        <View> 
          <Text>{item.Name}</Text>
          <Text>{item.Email}</Text>
          <Text>{item.Password}</Text>
        </View>
    )}
    />
    </>
  );
}

export default ViewUsers;