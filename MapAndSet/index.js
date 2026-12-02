// // // let obj={};

// // // obj["name"]="Akarsh";
// // // obj["Age"]=28;
// // // obj[1]="shirt";
// // let key={
// //   id:"23dfe3cf5t"
// // }

// // // obj[key]="Pant"
// // // console.log(obj)


// // // let obj=new Map();
// // // obj.set("name","Akarsh");
// // // obj.set("age",28)
// // // obj.set(key,"shirt")
// // // obj.set(1,"data")
// // // console.log(obj,"before");
// // // console.log(obj.has("phone"))
// // // console.log(obj.get("name"))
// // // console.log(obj.get("city"))
// // // obj.delete("age")
// // // // obj.clear()
// // // console.log(obj.size)
// // // console.log(obj,"after");

// let arr=[1,2,3,1,2,3,1,23,4,45,55,5]

// // {
// //   1:2,
// //     2:4
// // }
//     "akarsh":[{id:24,name:"akarsh"},{id:21,name:"Akarsh"}]   
let arr = [
    { id: 1, name: "Akarsh" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Akarsh" },
    { id: 4, name: "Priya" },
    { id: 5, name: "Rahul" },
    { id: 6, name: "Akarsh" }
];

let obj=new Map();
for(let i=0;i<arr.length;i++){
  let key =arr[i].name;
  if(!obj.has(key)){
    obj.set(key,[arr[i]])
  }else{
    let value=[...obj.get(key),arr[i]]
    obj.set(key,value)
  }
}
// let obj=new Map();
// for(let i=0;i<arr.length;i++){
//  let key= arr[i];
//   if(!obj.has(key)){
//     obj.set(key,1)
//   }else{
//     let value=obj.get(key)+1;
//     obj.set(key,value)
//   }
  
// }        


console.log(obj)



/// Set ----------------
let arr=[1,2,1];
// console.log(arr[0]);
let result = new Set(arr);

// result.add([10,2,1,2,1,2,3,3,2,4])
// result.add([10,2,1,2,1,2,3,3,2,4])
// let arr1=[1,2,3,4,5];
// result.add(arr1)
// result.add(arr1)
// console.log(result[0]);


// console.log(result.has(2));
// console.log(result.has([10,2,1,2,1,2,3,3,2,4]))
// console.log(result.has([1,2,3,4,5]))
// console.log(result.has(arr1))
let obj={name:"alka"}
let obj2=obj;
result.add(obj);
result.add(obj2);
// console.log(result);
// result.delete(obj2);
// result.clear()
console.log(result.size);


let res2=new Map();
res2.set("name","Akarsh");
res2.set("no","100")

console.log(res2)

for(let [key,value] of res2){
  console.log(key,"key")
  console.log(value,"value")
}


for(let data of result){
  console.log(data.name,"set")
}





