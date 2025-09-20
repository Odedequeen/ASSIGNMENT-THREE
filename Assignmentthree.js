// 1. Function basics & type conversions

function toNumber(value) {
  // convert input to number
  const num = Number(value);
  if (isNaN(num)) {
    return 0;  // if not a number, treat as 0
  }
  return num;
}

// 2. Main function to check the list

function checkList(shoppingList, homeInventory) {
  let itemsOkay = [];
  let itemsNeed = [];

  // using for loop
  for (let i = 0; i < shoppingList.length; i++) {
    let item = shoppingList[i];
    let name = item.name;
    let required = toNumber(item.requiredQty);
    let have = toNumber(homeInventory[name]);

    // logical operators
    if (have >= required) {
      itemsOkay.push(name);
    } else {
      itemsNeed.push(name);
  }

  return {
    okay: itemsOkay,
    need: itemsNeed
  };
}

// 3. Using array methods

function printResult(result) {
  console.log("✅ Items you have enough of:");
  console.log(result.okay.join(", "));

  console.log("⚠️ Items you need to restock:");
  console.log(result.need.join(", "));
}

// 4. Keys / values / entries example

function showInventory(inv) {
  console.log("Your current inventory:");
  // object entries
  for (const [key, val] of Object.entries(inv)) {
    console.log(key + ": " + val);
  }
}

// --- Example usage ---

const shoppingList = [
  { name: "Apples", requiredQty: "5" },  // string quantity
  { name: "Bread", requiredQty: 2 },
  { name: "Milk", requiredQty: 1 },
  { name: "Eggs", requiredQty: "6" }
];

const homeInventory = {
  Apples: 3,     // number
  Bread: "2",    // string but enough
  Milk: 0,       // you don’t have milk
  Eggs: "ten"    // invalid, treated as 0
};

showInventory(homeInventory);

const result = checkList(shoppingList, homeInventory);

printResult(result);


////////////////////////////////////////////////////////////
-

// 2. Main function to check the list