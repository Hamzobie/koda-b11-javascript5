let arr = [23,10,54,2,1]
let Max = 0;
let Min = 0;
let average=0;

for(let i=0;i<arr.length;i++){
    if(arr[i]>Max){
        Max = arr[i]
    }else{
        Min = arr[i]
    }
    average += arr[i]   
}
average=average/arr.length

console.log("Max: "+Max,"Min: "+Min,"Average: "+average)