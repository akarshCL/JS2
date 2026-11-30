
// // // // let arr = [
// // // //     [1, 2, 3],
// // // //     [4, 5, 6],
// // // //     [7, 8, 9]
// // // // ]
// // // // // let result=[]
// // // // // for(let i=0;i<arr.length;i++){
// // // // //     for(let j=0;j<arr.length;j++){
// // // // //       result[result.length]= arr[i][j]
// // // // //     }
// // // // // }
// // // // // console.log(result)

// // // // // for(let i=0;i<arr.length;i++){
// // // // //     let sum=0
// // // // //     for(let j=0;j<arr.length;j++){
// // // // //       sum += arr[j][i] 

// // // // //     }
// // // // //  console.log(sum)   
// // // // // }

// // // // let sum = 0
// // // // let result = []
// // // // let max=0;
// // // // for (let i = 0; i < arr.length; i++) {
// // // // let temparr=[]
// // // //     for (let j = 0; j < arr.length; j++) {
// // // //      let sum=  arr1[i][j]+ arr2[i][j]

// // // //      temparr.push(sum)

// // // //     }

// // // //     result.push(temparr)

// // // // }

// // // //  console.log(sum)
// // // //  console.log(result)
// // // //  console.log(max)



// // // let arr="abcd"
// // // // sub array => the element should be continuous traversal
// // // // [[1],[1,2],[1,2,3],[1,2,3,4]]
// // // // [2],[2,3],[2,3,4],
// // // // [3],[3,4]
// // // // [4]

// // // let result=[];

// // // for(let i=0;i<arr.length;i++){

// // //     for(let j=i;j<arr.length;j++){
// // // let tempArr=[];
// // //         for(let k=i;k<=j;k++){
// // // tempArr.push(arr[k]);
// // //         }
// // //         result.push(tempArr)
// // //         // console.log(tempArr,"temp Arr")

// // //     }
// // //     // console.log(result)
// // // }

// // // console.log(result)



// // let arr=[
// //     [1,2,3],
// //     [4,5,6],
// //     [7,8,9]
// // ]


// // //[
// // //[7,4,1],
// // //[8,5,2],
// // //[9,6,3]
// // // ]




// O(1)
// O(n)
// O(10)
// O(n2)
// O(n^3)


// i=0 
// j=1,2,3,4
// i=1
// j=2,3,4
// i=2
// j=3,4
// i=3
// j=4





let arr = [ 1,2,2,2,2,2,2, 2, 3, 4];
let target = 2
// console.log(Math.floor(arr.length/2))
// let arr=[4,5,6,7,8,1,2,3]
//left =0
//right=7;
// 2
function binarySearch() {
    let left = 0;
    let right = arr.length - 1;
    let ans=-1
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (target == arr[mid]) {
           ans=mid
        //    right=mid-1. // this si for first index taking out
        left=mid+1
        }
          else if(arr[mid]<target){
            left=mid+1
        }else{
            right=mid-1
        }

        // if (arr[left] < arr[mid]) {
        //     if (target < arr[mid] && target >= arr[left]) {

        //         right = mid - 1
        //     } else {
        //         left = mid + 1
        //     }
        // } else {
        //     // 4<6 && 6<=7
        //     // 6>4 && 7>=6
        //     if (arr[mid] < target && target <= arr[right]) {
        //         // target>arr[mid] && arr[right]>=target
        //         left = mid + 1

        //     } else {
        //         right = mid - 1
        //     }

        // }


      

    }
    return ans;
}

console.log(binarySearch())