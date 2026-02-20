
let isSorting = false;
let isSorted = false;

let array = [];
let container = document.getElementById("array-container");

function disableButtons(state) {
    let buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
        if (btn.innerText !== "Generate Array") {
            btn.disabled = state;
        }
    });
}

// function sleep() {
//     let speed = document.getElementById("speed").value;
//     return new Promise(resolve => setTimeout(resolve, speed))};
  
function sleep() {
  const speed = Number(document.getElementById("speed").value); // 50–1000
  const minDelay = 20;
  const maxDelay = 1000;

  const delay = maxDelay - speed + minDelay;
  return new Promise(resolve => setTimeout(resolve, delay));
}


function setActiveButton(btnId) {
  document.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  document.getElementById(btnId).classList.add("active");
}


//generate array
// function generateArray() {
//     if (isSorting) return;

//     isSorted = false;
//     container.innerHTML = "";
//     array = [];

//     for (let i = 0; i < 25; i++) {
//         let value = Math.floor(Math.random() * 200) + 20;
//         array.push(value);
//     }

//     let maxValue = Math.max(...array);

//     for (let i = 0; i < array.length; i++) {
//         let bar = document.createElement("div");
//         bar.classList.add("bar");

//         let height = (array[i] / maxValue) * 250;
//         bar.style.height = height + "px";

//         bar.innerText = array[i];
//         bar.style.color = "white";
//         bar.style.fontSize = "12px";
//         bar.style.textAlign = "center";

//         container.appendChild(bar);
//     }
// }
function generateArray() {
  container.innerHTML = "";
  array = [];

  for (let i = 0; i < 25; i++) {
    let value = Math.floor(Math.random() * 200) + 20;
    array.push(value);
  }

  const maxVal = Math.max(...array);
  const containerHeight = 300;

  array.forEach(value => {
    const bar = document.createElement("div");
    bar.classList.add("bar");

    const height = (value / maxVal) * containerHeight;
    bar.style.height = height + "px";
    bar.innerText = value;

    container.appendChild(bar);
  });
}
let steps = [];
let stepIndex = 0;
let isPaused = false;
let intervalId = null;



// ---------------- BUBBLE SORT ----------------
async function bubbleSort() {
    if (isSorting) return;
    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Bubble Sort | Time: O(n²) | Space: O(1)";

    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {

            bars[j].style.backgroundColor = "red";
            bars[j + 1].style.backgroundColor = "red";

            await sleep();

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                bars[j].style.height = array[j] + "px";
                bars[j + 1].style.height = array[j + 1] + "px";
            }

            bars[j].style.backgroundColor = "#38bdf8";
            bars[j + 1].style.backgroundColor = "#38bdf8";
            for (let i = 0; i < bars.length; i++) {
            bars[i].style.backgroundColor = "green";
}

        }
    }

    isSorted = true;
    disableButtons(false);
    isSorting = false;
}

// ---------------- SELECTION SORT ----------------
async function selectionSort() {
    if (isSorting) return;
    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Selection Sort | Time: O(n²) | Space: O(1)";

    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        let minIndex = i;
        bars[minIndex].style.backgroundColor = "orange";

        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.backgroundColor = "red";
            await sleep();

            if (array[j] < array[minIndex]) {
                bars[minIndex].style.backgroundColor = "#38bdf8";
                minIndex = j;
                bars[minIndex].style.backgroundColor = "orange";
            } else {
                bars[j].style.backgroundColor = "#38bdf8";
            }
        }

        [array[i], array[minIndex]] = [array[minIndex], array[i]];
        bars[i].style.height = array[i] + "px";
        bars[minIndex].style.height = array[minIndex] + "px";

        bars[minIndex].style.backgroundColor = "#38bdf8";
        for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "green";
}

    }

    isSorted = true;
    disableButtons(false);
    isSorting = false;
}

// ---------------- INSERTION SORT ----------------
async function insertionSort() {
    if (isSorting) return;
    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Insertion Sort | Time: O(n²) | Space: O(1)";

    let bars = document.getElementsByClassName("bar");

    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        bars[i].style.backgroundColor = "red";
        await sleep();

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            bars[j + 1].style.height = array[j] + "px";
            bars[j].style.backgroundColor = "orange";
            j--;
            await sleep();
        }

        array[j + 1] = key;
        bars[j + 1].style.height = key + "px";

        for (let k = 0; k <= i; k++) {
            bars[k].style.backgroundColor = "#38bdf8";
            for (let i = 0; i < bars.length; i++) {
             bars[i].style.backgroundColor = "green";
}

        }
    }

    isSorted = true;
    disableButtons(false);
    isSorting = false;
}

// ---------------- BINARY SEARCH ----------------
// async function binarySearch() {

//     if (!isSorted) {
//         alert("Please sort the array before Binary Search");
//         return;
//     }

//     if (isSorting) return;
//     isSorting = true;
//     disableButtons(true);

//     document.getElementById("complexity").innerText =
//         "Binary Search | Time: O(log n) | Space: O(1)";

//     let bars = document.getElementsByClassName("bar");
//     let target = prompt("Enter value to search:");
//     if (target === null) {
//         disableButtons(false);
//         isSorting = false;
//         return;
//     }

//     target = Number(target);

//     let left = 0;
//     let right = array.length - 1;

//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2);

//         bars[mid].style.backgroundColor = "red";
//         await sleep();

//         if (array[mid] === target) {
//             bars[mid].style.backgroundColor = "green";
//             break;
//         } 
//         else if (array[mid] < target) {
//             for (let i = left; i <= mid; i++) {
//                 bars[i].style.backgroundColor = "#94a3b8";
//             }
//             left = mid + 1;
//         } 
//         else {
//             for (let i = mid; i <= right; i++) {
//                 bars[i].style.backgroundColor = "#94a3b8";
//             }
//             right = mid - 1;
//         }
//     }

//     disableButtons(false);
//     isSorting = false;
// }
async function binarySearch() {
    if (isSorting) return;

    if (!isSorted) {
        alert("Please sort the array before Binary Search");
        return;
    }

    let target = Number(document.getElementById("searchValue").value);

    if (isNaN(target)) {
        alert("Please enter a valid number");
        return;
    }

    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Binary Search | Time: O(log n) | Space: O(1)";

    let bars = document.getElementsByClassName("bar");

    let left = 0;
    let right = array.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        bars[mid].style.backgroundColor = "red";
        await sleep();

        if (array[mid] === target) {
            bars[mid].style.backgroundColor = "green";
            break;
        }
        else if (array[mid] < target) {
            for (let i = left; i <= mid; i++) {
                bars[i].style.backgroundColor = "#94a3b8";
            }
            left = mid + 1;
        }
        else {
            for (let i = mid; i <= right; i++) {
                bars[i].style.backgroundColor = "#94a3b8";
            }
            right = mid - 1;
        }
    }

    disableButtons(false);
    isSorting = false;
}
// ---------------- MERGE SORT ----------------

async function mergeSort() {
    if (isSorting) return;
    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Merge Sort | Time: O(n log n) | Space: O(n)";

    let bars = document.getElementsByClassName("bar");

    await mergeSortHelper(array, 0, array.length - 1, bars);

    // mark array as sorted
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "green";
    }

    isSorted = true;
    disableButtons(false);
    isSorting = false;
}

// ---------------- MERGE SORT HELPER ----------------

async function mergeSortHelper(arr, left, right, bars) {
    if (left >= right) return;

    let mid = Math.floor((left + right) / 2);

    await mergeSortHelper(arr, left, mid, bars);
    await mergeSortHelper(arr, mid + 1, right, bars);
    await merge(arr, left, mid, right, bars);
}

// ---------------- MERGE LOGIC ----------------

async function mergeSort() {
    if (isSorting) return;
    isSorting = true;
    disableButtons(true);

    document.getElementById("complexity").innerText =
        "Merge Sort | Time: O(n log n) | Space: O(n)";

    let bars = document.getElementsByClassName("bar");
    await mergeSortHelper(array, 0, array.length - 1, bars);

    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = "green";
    }

    disableButtons(false);
    isSorting = false;
}

async function mergeSortHelper(arr, left, right, bars) {
    if (left >= right) return;

    let mid = Math.floor((left + right) / 2);

    await mergeSortHelper(arr, left, mid, bars);
    await mergeSortHelper(arr, mid + 1, right, bars);
    await merge(arr, left, mid, right, bars);
}

async function merge(arr, left, mid, right, bars) {
    let temp = [];
    let i = left;
    let j = mid + 1;

    // 🔴 comparison phase
    while (i <= mid && j <= right) {
        bars[i].style.backgroundColor = "red";
        bars[j].style.backgroundColor = "red";
        await sleep();

        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            bars[i].style.backgroundColor = "#38bdf8";
            i++;
        } else {
            temp.push(arr[j]);
            bars[j].style.backgroundColor = "#38bdf8";
            j++;
        }
    }

    while (i <= mid) temp.push(arr[i++]);
    while (j <= right) temp.push(arr[j++]);

    // 🔥 OVERWRITE PHASE (THIS IS THE REAL ANIMATION)
    for (let k = left; k <= right; k++) {
        arr[k] = temp[k - left];
        bars[k].style.height = (arr[k] / 220) * 250 + "px";
        bars[k].style.backgroundColor = "orange";
        await sleep();
        bars[k].style.backgroundColor = "#38bdf8";
    }
}
