function reverseArray(arr) {
  // Write your own code
let n = arr.length;

  for (let i = 0; i < Math.floor(n / 2); i++) {
    let temp = arr[i];
    arr[i] = arr[n - 1 - i];
    arr[n - 1 - i] = temp;
  }

  return arr;
}
