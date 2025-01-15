let array = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));


const visualizationContainer = document.getElementById('visualization');

function displayArray(arr) {
    visualizationContainer.innerHTML = '';
    arr.forEach(value => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = `${value * 4}px`;
        visualizationContainer.appendChild(bar);
    });
}


displayArray(array);
function resetArray() {
    array = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));
    displayArray(array);
}

async function startBubbleSort() {
    resetArray();
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                displayArray(array);  
                await new Promise(resolve => setTimeout(resolve, 100));  
            }
        }
    }
}

async function selectionsort(){
    resetArray();
    let n=array.length;
    for(let i=0;i<n-1;i++){
        let minindex=i;

        for(let j=i+1;j<n;j++){
            if(array[j]<array[minindex]){
                minindex=j;
            }
        }

        if(minindex!==i){
            [array[minindex],array[i]]=[array[i],array[minindex]]
            displayArray(array);
            await new Promise(resolve=>setTimeout(resolve,100) )
    
    }
}
   
}

 async function insertionsort(){
    resetArray();
    for(let i=1;i<array.length;i++){
        let cur=array[i];
        let current=i-1;
        while(current>=0&&array[current]>cur){
           array[current+1]=array[current];
           current--;
           displayArray(array)
        await new Promise(resolve=>setTimeout(resolve,100));
        }
        array[current+1]=cur;
        displayArray(array)
        await new Promise(resolve=>setTimeout(resolve,100));
    }
   
}

async function quicksort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        
        let pi = await partition(arr, low, high);

        
        await quicksort(arr, low, pi - 1);
        await quicksort(arr, pi + 1, high);
    }
}

async function partition(arr, low, high) {
    let pivot = arr[high]; 
    let i = low - 1; 
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            
            [arr[i], arr[j]] = [arr[j], arr[i]];
            displayArray(arr); 
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    displayArray(arr); 
    await new Promise(resolve => setTimeout(resolve, 100));

    return i + 1; 
}



async function startQuickSort() {
    resetArray(); 
    await quicksort(array); 
}

async function mergesort(arr, left = 0, right = arr.length - 1) {
    if (left < right) {
        let mid = Math.floor((left + right) / 2);
        await mergesort(arr, left, mid);
        await mergesort(arr, mid + 1, right);
        await merge(arr, left, mid, right);
    }
}

async function merge(arr, left, mid, right) {
    const n1 = mid - left + 1;
    const n2 = right - mid;

    let leftArray = new Array(n1);
    let rightArray = new Array(n2);

    for (let i = 0; i < n1; i++) leftArray[i] = arr[left + i];
    for (let j = 0; j < n2; j++) rightArray[j] = arr[mid + 1 + j];

    let i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
        if (leftArray[i] <= rightArray[j]) {
            arr[k] = leftArray[i];
            i++;
        } else {
            arr[k] = rightArray[j];
            j++;
        }
        k++;
        displayArray(arr);
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    while (i < n1) {
        arr[k] = leftArray[i];
        i++;
        k++;
        displayArray(arr);
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    while (j < n2) {
        arr[k] = rightArray[j];
        j++;
        k++;
        displayArray(arr);
        await new Promise(resolve => setTimeout(resolve, 100));
    }
}


async function startmergesort() {
    resetArray(); 
    await mergesort(array); 
}
