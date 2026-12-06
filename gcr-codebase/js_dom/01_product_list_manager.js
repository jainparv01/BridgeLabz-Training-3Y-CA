// Assignment 1: Dynamic Product List Manager (Event Delegation)
// Required HTML: #productInput, #addProductBtn, #productList (a ul).
// Each product is an li containing a span, Edit button and Delete button.

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("productInput");
  const addButton = document.getElementById("addProductBtn");
  const productList = document.getElementById("productList");

  if (!input || !addButton || !productList) {
    console.error("Required elements: #productInput, #addProductBtn, #productList");
    return;
  }

  function addProduct() {
    const productName = input.value.trim();
    if (!productName) return;

    const item = document.createElement("li");
    const name = document.createElement("span");
    name.className = "product-name";
    name.textContent = productName;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";

    item.append(name, editButton, deleteButton);
    productList.appendChild(item);
    input.value = "";
    input.focus();
  }

  addButton.addEventListener("click", addProduct);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addProduct();
  });

  // One delegated click listener handles every Edit/Delete button.
  productList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button || !productList.contains(button)) return;

    const item = button.closest("li");
    if (button.dataset.action === "delete") {
      item.remove();
      return;
    }

    if (button.dataset.action === "edit") {
      const name = item.querySelector(".product-name");
      if (item.querySelector("input")) return;

      const editor = document.createElement("input");
      editor.type = "text";
      editor.value = name.textContent;
      editor.className = "product-editor";
      name.replaceWith(editor);
      editor.focus();
      editor.select();

      const saveEdit = () => {
        if (!editor.isConnected) return;
        const updatedName = editor.value.trim() || name.textContent;
        const updatedNameElement = document.createElement("span");
        updatedNameElement.className = "product-name";
        updatedNameElement.textContent = updatedName;
        editor.replaceWith(updatedNameElement);
      };

      editor.addEventListener("blur", saveEdit, { once: true });
      editor.addEventListener("keydown", (keyEvent) => {
        if (keyEvent.key === "Enter") editor.blur();
        if (keyEvent.key === "Escape") {
          editor.value = name.textContent;
          editor.blur();
        }
      });
    }
  });
});
