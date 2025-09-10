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

    root.left = this.structureTree(leftArr);
    root.right = this.structureTree(rightArr);

    return root;
  }
  
  insert(value, node = this.root) {
    if (!this.root) {
      this.root = new Node(value);
      return this.root;
    }

    if (value === node.data) {
      return node; 
    }

    if (value < node.data) {
      if (!node.left) {
        node.left = new Node(value);
        return node.left;
      }
      return this.insert(value, node.left);
    } else {
      if (!node.right) {
        node.right = new Node(value);
        return node.right;
      }
      return this.insert(value, node.right);
    }
  }

  delete(value, root = this.root, parent = null) {
    if (!root) return false;

    if (value < root.data) {
      return this.delete(value, root.left, root);
    } else if (value > root.data) {
      return this.delete(value, root.right, root);
    } else { 
      // Handles node that has no children
      if (!root.right && !root.left) {
        if (parent.left === root) parent.left = null;
        else parent.right = null;
        root = null;
      }
      // Handle node that has one child
      else if (!root.right || !root.left) {
        const child = root.left ? root.left : root.right;
        if (parent.left === root) {
          parent.left = child;
        } else {
          parent.right = child;
        }
        root = null;
      } else {
        let successorParent = root;
        let successor = root.right;

        // find the leftmost node in the right subtree
        while (successor.left) {
          successorParent = successor;
          successor = successor.left;
        }

        // replace root's value with successor's
        root.data = successor.data;

        // remove the successor from its original spot
        if (successorParent.left === successor) {
          successorParent.left = successor.right;
        } else {
          successorParent.right = successor.right;
        }
      }
      return true;
    }
  }

  find(value, root = this.root) {
    if (!this.root) return null;

    if (value < root.data) {
      return this.find(value, root.left);
    } else if (value > root.data) {
      return this.find(value, root.right);
    } else {
      return root;
    }
  }

  levelOrderForEach(callback) {
    let queue = [this.root];

    while (queue.length != 0) {
      const node = queue.shift();
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);

      callback(node.data)
    }
  }

  inOrderForEach(callback, root = this.root) {
    if (!root) return null;
    
    this.inOrderForEach(callback, root.left);
    callback(root.data);
    this.inOrderForEach(callback, root.right);
  }

  preOrderForEach(callback, root = this.root) {
    if (!root) return null;

    callback(root.data);
    this.preOrderForEach(callback, root.left);
    this.preOrderForEach(callback, root.right);
  }

  postOrderForEach(callback, root = this.root) {
    if (!root) return null;

    this.postOrderForEach(callback, root.left);
    this.postOrderForEach(callback, root.right);
    callback(root.data);
  }

  height(value, root = this.root) {
    if (!root) return null;

    if (value < root.data) {
      return this.height(value, root.left);
    } else if (value > root.data) {
      return this.height(value, root.right);
    } else {
      return this._nodeHeight(root);
    }
  }
  
  _nodeHeight(node) {
    if (!node) return -1; // convention: empty child = -1
    const leftHeight = this._nodeHeight(node.left);
    const rightHeight = this._nodeHeight(node.right);
    return 1 + Math.max(leftHeight, rightHeight);
  }

  depth(value, count = 0, root = this.root) {
    if (!root) return null;
    if (value < root.data) return this.height(value, count + 1, root.left);
    else if (value > root.data) return this.height(value, count + 1, root.right);
    else return count;
  }

  isBalanced(root = this.root) {
    if (!root) return true; 

    const leftHeight = this._nodeHeight(root.left);
    const rightHeight = this._nodeHeight(root.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this.isBalanced(root.left) && this.isBalanced(root.right);
  }

  rebalance() {
    const values = [];
    this.inOrderForEach((data) => values.push(data));
    this.root = this.buildTree(values);
    return this.root;
  }

  prettyPrint(node, prefix = '', isLeft = true) {
    if (node === null) {
      return;
    }

    if (node.right != null) {
      this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }

    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);

    if (node.left != null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }
}

const arr = [7, 3, 1, 5, 9, 2, 8, 5, 3, 12];

const tree = new Tree()
tree.buildTree(arr)
tree.insert(14)
tree.insert(13)
tree.insert(15)
console.log(tree.isBalanced())
tree.rebalance()
console.log(tree.isBalanced())