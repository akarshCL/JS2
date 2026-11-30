// // // // // function a(callback){
// // // // // callback()
// // // // // }
// // // // // // higher order function are those function which accepts function as an its parameter or it returns a function is called as HOF
// // // // // function c(){
// // // // //     return function d(){

// // // // //     }
// // // // // }
// // // // // function b(){

// // // // // }

// // // // // a(b)


// // // // function penPaperTest(){
// // // //     console.log("Pen Paper test has been completed");

// // // //     // callback();
// // // //     return viva;


// // // // }
// // // // function viva(){
// // // // return "viva has been completed"
// // // //     // console.log("viva has been completed")
// // // // }
// // // // const result= penPaperTest()
// // // // console.log(result())



// // // function calculator(c,d,callback){
// // //    console.log(callback(c,d)) 
// // // }

// // // function add(a,b){
// // //     return a+b
// // // }
// // // calculator(10,20,function (a,b){
// // // return a+b
// // // })
// // // // calculator(10,20,add)
// // // // console.log(calculator(20,30,add))

// // // let res=function (a,b){
// // // return a+b
// // // }
// // // res()


// // // map,filter,reduce

// // let arr=[1,2,3,4,5];


// // // let res=[];
// // // for(let i=0;i<arr.length;i++){
// // //     let data=arr[i]*2
// // //     res.push(data)
// // // }

// // // console.log(res)
// // // let res=arr.map((item,index)=>{return item*2})
// // let res=arr.map(item=>item*2)
// // console.log(res)
// // console.log(arr)

// const students = [
//     { id: 1, name: "Aarav", batch: "MERN 21", marks: 85 },
//     { id: 2, name: "Rahul", batch: "MERN 22", marks: 72 },
//     { id: 3, name: "Priya", batch: "MERN 21", marks: 91 },
//     { id: 4, name: "Sneha", batch: "MERN 23", marks: 68 },
//     { id: 5, name: "Aman", batch: "MERN 22", marks: 78 },
//     { id: 6, name: "Rohit", batch: "MERN 21", marks: 95 },
//     { id: 7, name: "Neha", batch: "MERN 23", marks: 55 },
//     { id: 8, name: "Karan", batch: "MERN 22", marks: 88 },
//     { id: 9, name: "Anjali", batch: "MERN 21", marks: 62 },
//     { id: 10, name: "Vikas", batch: "MERN 23", marks: 74 },
//     { id: 11, name: "Pooja", batch: "MERN 22", marks: 89 },
//     { id: 12, name: "Arjun", batch: "MERN 21", marks: 45 },
//     { id: 13, name: "Simran", batch: "MERN 23", marks: 96 },
//     { id: 14, name: "Mohit", batch: "MERN 22", marks: 58 },
//     { id: 15, name: "Ishita", batch: "MERN 21", marks: 82 }
// ];

// let result=students.map((item)=>{
//     console.log(item.marks);
//     if(item.marks>70){
//         item["result"]="pass"
//     }else{
//          item["result"]="fail"
//     }
//     return item
// })
// console.log(result)

let arr = [1, 2, 3, 4, 4];
// let result=arr.map(item=>item+1).filter(item=>item%2!=0)
// let result2=arr.find(item=>item%2==0).map(item=>item*2)//
// console.log(result2)
// let resFilter=arr.filter(item=>item%2==0)
// let resFind=arr.find(item=>item%2==0)
// console.log(resFilter,"resFilter")
// console.log(resFind,"resFind")



// let res = arr.reduce((acc, cur) => {
//     acc = acc * cur
//     // console.log(acc,cur)
//     return acc
// }, 1)

// console.log(res)

let ar = [{
    id: 1,
    name: "mango"
},
{
    id: 2,
    name: "apple"
},
{
    id: 3,
    name: "mango"
},
]

// let obj={
//     mango: [{
//         id: 1,
//         name: "mango"
//     }, {
//         id: 3,
//         name: "mango"
//     }],
//     apple:[{
//     id: 2,
//     name: "apple"
// }]

// }

// let ar=["apple","mango","apple"]
// let obj={};

// for(let i=0;i<ar.length;i++){
//     // if(obj.includes(ar[i]))
//     let key=ar[i].name
//     if(obj[key]){
//         obj[key]++
//     }else{
//         obj[key]=1
//     }

// }

// console.log(obj)

// let result=ar.reduce((acc,cur)=>{
//     // console.log(acc,cur)
//     if(!acc[cur.name]){
//         acc[cur.name]=[cur]
//     }else{
//          acc[cur.name].push(cur)
//     }
//     return acc

// },{})
let result=ar.reduce((acc,cur)=>{
    // console.log(acc,cur)
    if(!acc[cur.name]){
        acc[cur.name]=[]
    }

         acc[cur.name].push(cur)
   
    return acc

},{})
console.log(result)