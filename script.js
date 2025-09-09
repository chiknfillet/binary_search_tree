class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    this.root = null;
  }

  buildTree(array) {
    array.sort((a, b) => a - b);
    const sortedArray = [...new Set(array)];

    this.root = this.structureTree(sortedArray);

    return this.root;
  }

  structureTree(array) {
    if (array.length === 0) return null;   
    if (array.length === 1) return new Node(array[0]); 

    const mid = Math.floor(array.length / 2);
    const root = new Node(array[mid]);

    const leftArr = array.slice(0, mid);
    const rightArr = array.slice(mid + 1);

    root.left = this.buildTree(leftArr);
    root.right = this.buildTree(rightArr);

    return root;
  }

  
}

const tree = new Tree()
console.log(tree.buildTree([1, 2, 3, 4, 5]))