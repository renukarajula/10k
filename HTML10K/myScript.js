//Callback hell
// function order(dispatch) {
//     console.log("Order placed successfullly")
//     dispatch("Dispatch successfully")
// }
// function shipping(delvery) {
//     console.log("Shipping success");
//     delvery("Out of delevery")

// }
// order((res1) => {
//     console.log(res1)
//     shipping((res2) => {
//         console.log(res2)
//     })
// })
//Promises
// Promise.resolve(1)
//   .then(val => {
//     console.log(val);
//     return val + 1;
//   })
//   .then(val => console.log(val));

//task promises

// const p=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("Data Loaded")
//     },2000);

// });
// p.then(res=>console.log(res));

// const URL="https://dummyjson.com/quotes";
// fetch(URL).then(res=>res.json()).then(data=>console.log(data))

// fetch("https://dummyjson.com/quotes")
// .then(res=>res.json())
// .then(data=>{
//     for(i=0;i<data.quotes.length;i++){
//         console.log(data.quotes[i].id,data.quotes[i].quote);
//     }
// })

// fetch("https://dummyjson.com/todos")
// .then(res=>res.json()).then(data=>console.log(data))

// fetch("https://dummyjson.com/todos")
// .then(res=>res.json())
// .then(data=>{
//     for(i=0;i<data.todos.length;i++){
//         console.log(data.todos[i].todo,data.todos[i].userId)
//     }
// })


// fetch("https://jsonplaceholder.typicode.com/photos")
// .then(res=>res.json()).then(data=>console.log(data))

// fetch("https://jsonplaceholder.typicode.com/photos")
// .then(res=>res.json())
// .then(data=>{
//     for(i=0;i<5;i++){
//         console.log(data[i].id,data[i].title,data[i].thumbnailUrl);
//     }
// })

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
// .then(res=>res.json()).then(data=>console.log(data))

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
//  .then(res=>res.json())
//  .then(data=>{
//      for(i=0;i<data.game_indices.length;i++){
//          console.log(data.game_indices[i].game_index);
//      }
//  })

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
//   .then(res => res.json())
//   .then(data => {
//     for (let i = 0; i < data.abilities.length; i++) {
//       console.log(data.abilities[i].ability.name);
//     }
//   });


// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
//    .then(res => res.json())
//    .then(data => {
//      for (let i = 0; i < data.forms.length; i++) {
//        console.log(data.forms[i].name);
//      }
//    });


// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
//    .then(res => res.json())
//    .then(data => {
//      for (let i = 0; i < data.past_abilities.length; i++) {
//        console.log(data.past_abilities[i].generation.name);
//      }
//    });

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
// .then(res=>res.json())
// .then(data=>console.log(data))

// fetch("https://pokeapi.co/api/v2/pokemon/ditto")
// .then(res=>res.json())
// .then(data=>{//console.log(data)
//   for(i=0;i<data.past_abilities.length;i++){
//     for(j=0;j<data.past_abilities[i].abilities.length;j++){
//       console.log(data.past_abilities[i].abilities[j].slot)
//     }
//   }
// })

fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then(res=>res.json())
.then(data=>{
  for(i=0;i<data.past_abilities.length;i++){
    console.log(data.past_abilities[i].abilities);
  }
})









