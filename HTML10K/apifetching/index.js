

// let options = {
//     "method": "get"
// };

// fetch("http://localhost:3000/data", options)
//     .then(res => res.json())
//     .then(res => console.log(res));

let options={
    "method":"PATCH",
    "headers":{
        "Content-Type":"application/json"
    },
    "body":JSON.stringify(
        {
           name: "Roopaaa"
          
        }
    )
}

fetch("http://localhost:3000/students/ZyuUK1mWuHE",options)
.then(res=>{
    if(res.ok){
        console.log("Data updated")
    }
    else{
        console.log("Data not updated")
    }
})
//fetch("http://localhost:3000/students")

// fetch("http://localhost:3000/students", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     name: "Cherry",
//     course: "B.Pharma",
//     year: 3
//   })
// })