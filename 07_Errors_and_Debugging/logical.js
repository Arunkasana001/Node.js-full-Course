const logical = () => {
  //Logical Error--

  let num = 5;
  if ((num = 10)) {
    console.log(num);
  } else {
    console.log("num is not 10");
  }

  // let arr = [1,2,3,4,5];
  // for (let i = 0; i<=arr.length; i++
  // ){
  //   console.log(arr[i]); // Prints undefined at the end of the arr

  // }

//   let num = "10";
  // console.log(num + 5); //Expected result: 15, but  prints: 105 
// };
}
module.exports = logical;
