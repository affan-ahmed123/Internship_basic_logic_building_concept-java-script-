let a=10;
let b=20;
if(a>b){
    concole.log("a is grater than b");
}
else{
    console.log("b is breater than a ");
}

let c=20;
if(c%2==0){
    console.log("c is even number");
}
else{
    console.log("c is odd number");
}

let array=[2,3,4,5,6];
let largestnumber=array[0];
for(let i=0;i<array.length;i++){
    if(array[i]>largestnumber){
     largestnumber=array[i];
    }
}
console.log("this is the largest number"+largestnumber);

let array1=[2,3,4,5,6,7];
let sum=0;
for(let i=0;i<array1.length;i++){
    sum=sum+array1[i];
}
console.log("the sum of total number in array is"+sum);

let array2=[12,22,36,47,5,68,79,89,99,100];
for(let i=0;i<array2.length;i++){
    let num=array2[i];
    if(num%2==0){
       console.log("even:"+array2[i]); 
    }
    else{
        console.log("odd:"+array2[i]);
    }
}
let array3=[2,34,55,66,77,33,99,55];
let even=[];
let odd=[];
count1=0;
count2=0;
for(let i=0;i<array3.length;i++){
    let num1=array3[i];
    if(num1%2==0){
        even[count1]=num1;
        count1=count1+1;
    }
    else{
        odd[count2]=num1;
        count2=count2+1;
    }
}
console.log("evens:"+even);
console.log("odds:"+odd);

let word="level";
let left=0;
let right=word.length-1;
let palindrome=true;
for(let i=0;i<word.length-1;i++){
    if(word[left]!==word[right]){
        palindrome=false;
        break;
    }
    else{
        left++;
        right--;
    }
}
if(!palindrome){
    console.log(" the word is not palindrome"+word);
}
else{
        console.log(" the word is  palindrome"+word);

}
let word2 = "listen";
let word3 = "silent";
let anagram = true;

if (word2.length !== word3.length) {
    anagram = false; 
} else {
    for (let i = 0; i < word2.length; i++) {
        let countInWord2 = 0;
        let countInWord3 = 0;
        for (let j = 0; j < word2.length; j++) {
            if (word2[j] == word2[i]) {
                countInWord2 = countInWord2 + 1;
            }
        }
        for (let j = 0; j < word3.length; j++) {
            if (word3[j] == word2[i]) {
                countInWord3 = countInWord3 + 1;
            }
        }

        if (countInWord2 !== countInWord3) {
            anagram = false;
            break;
        }
    }
}

if (!anagram) {
    console.log("the " + word2 + " and " + word3 + " is not anagram");
} else {
    console.log("the " + word2 + " and " + word3 + " is anagram");
}