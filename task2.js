let word1="affan";
let word2="naffa";
let anagram=true;
if(word1.length!==word2.length){
    anagram=false;
}
    else{
        for(let i=0;i<word1.length;i++){
            let count1=0;
            let count2=0;
            for(let j=0;j<word2.length;j++){
                if(word1[i]==word2[j]){
                    count1++;
                }
                if(word1[i]==word2[j]){
                    count2++;
                }
            }
            if(count1!==count2){
                anagram=false;
                break;

            }
        }
    }
    if(anagram){
        console.log(word1+"and"+word2+"is a anagram");
    }
    else{
    console.log(word1+"and"+word2+"not anagram");
}
