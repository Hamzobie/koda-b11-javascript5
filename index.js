let arr = [23,10,54,2,4]
let max = arr[0];
let min = arr[0];
let average=0;

for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        max = arr[i]
    }else if(arr[i]<min){
        min = arr[i]
    }
    average += arr[i]   
}
average=average/arr.length

console.log("Max: "+max,"Min: "+min,"Average: "+average)