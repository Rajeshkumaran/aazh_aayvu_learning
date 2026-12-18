class MinHeap{
    constructor(){
        this.data = [];
    }

    swap(x,y){
        const temp = this.data[x];
        this.data[x] = this.data[y];
        this.data[y] = temp;
    }

    heapifyUp(){
        let currentIndex = this.data.length - 1;
        while(currentIndex > 0){
            let parentIndex = Math.floor((currentIndex - 1)/2)
            if(this.data[currentIndex] < this.data[parentIndex]){
                this.swap(currentIndex, parentIndex)
                currentIndex = parentIndex;
            }else{
                break;
            }
        }
    }

    insert(element){
        this.data.push(element);
        this.heapifyUp();
    }

    heapifyDown(){
        let currentIndex = 0;
        
        while(true){
            let leftChildIndex = 2 * currentIndex + 1;
            let rightChildIndex = 2 * currentIndex + 2;
            let swapIndex = currentIndex
            
            if(leftChildIndex < this.data.length && this.data[swapIndex] > this.data[leftChildIndex])
                swapIndex = leftChildIndex

            if(rightChildIndex < this.data.length && this.data[swapIndex] > this.data[rightChildIndex])
                swapIndex = rightChildIndex

            if(swapIndex == currentIndex) break;

            this.swap(swapIndex, currentIndex);
            currentIndex = swapIndex
        }
    }

    remove(){

        if(this.data.length==0) return;

        const element = this.data[0]
        if(this.data.length!=1)
            {
                this.data[0] = this.data.pop();
                this.heapifyDown()
            }
        return element;
    }

    peek(){
        if(this.data.length==0) return;
        return this.data[0];
    }
}

const minHeap = new MinHeap();

minHeap.insert(5)
minHeap.insert(4)
minHeap.insert(3)
minHeap.insert(6)
minHeap.insert(0)
minHeap.insert(1)

console.log(minHeap);
console.log(minHeap.remove())
console.log(minHeap);
console.log(minHeap.peek())
console.log(minHeap.remove())
console.log(minHeap.peek())

