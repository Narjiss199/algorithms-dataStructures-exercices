/*
  Write a function that performs mergesort
  Name the function mergeSort
  It will take in a array of numbers and return a sorted array numbers

  You'll need to write more than just one function
*/

const mergeSort = (nums) => {
  // base case
if (nums.length < 2) {
 return nums;
}

 const firstArr = nums.slice(0, nums.length / 2)
 const secondArr = nums.slice(nums.length / 2)

 // Recursive Call
//    if (firstArr.length > 1) {
//        console.log(firstArr);

//        mergeSort(firstArr)
//    }
//    if (secondArr.length > 1) {
//        console.log(secondArr);

//        mergeSort(secondArr)
//    }

 // Comparation

 return merge(mergeSort(firstArr), mergeSort(secondArr));
};

const merge = (firstArr, secondArr) => {
 const sortedArr = [];

 // go until one list runs outs
 while (firstArr.length && secondArr.length) {
  if (firstArr[0] <= secondArr[0]) {
    // shift removes the first element in an array and returns it
    // it's like .pop() for the front
    sortedArr.push(firstArr.shift());
  } else {
    sortedArr.push(secondArr.shift());
  }
}
console.log(sortedArr.concat(firstArr, secondArr));

 return sortedArr.concat(firstArr, secondArr);
}

// unit tests
// do not modify the below code
test.skip("merge sort", function () {
  const nums = [10, 5, 3, 8, 2, 6, 4, 7, 9, 1];
  const ans = mergeSort(nums);
  expect(ans).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});
