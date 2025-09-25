'use strict';

const div = document.getElementById("editor");
const textarea = document.getElementById("editorTextarea");
const table = document.getElementById("Table");
const headers = table.querySelectorAll("th");

//1. --- Робота з редактором --- //

//функція для відкриття редактора
function openEdit() {   
  textarea.value = div.textContent; // Копіюємо текст з div в textarea
  div.style.display = "none";     // Ховаємо div
  textarea.style.display = "block"; // Показуємо textarea 
  textarea.focus();            
}
//функція для збереження змін
function saveEdit() {  
  div.textContent = textarea.value; // виконуємо зворотні дії до попередньої функції
  textarea.style.display = "none";
  div.style.display = "block";
}

//функція для обробки комбінацій клавіш
function listenKeyPresses(event) {
  if (event.ctrlKey && event.key === 'e') {
    event.preventDefault();
    openEdit();
  }
  if (event.ctrlKey && event.key === 's') {
    event.preventDefault();
    saveEdit();
  }
}

//2. --- Робота з таблицею --- //

// функція повертає текст з комірки в рядку у певній колонці
function getCellValue(row, columnIndex) {
  return row.cells[columnIndex].textContent.trim();
}

// функція перевіряє чи всі значення в колонці є числовими
function isColumnNumeric(rows, columnIndex) {
  return rows.every(row => !isNaN(parseFloat(getCellValue(row, columnIndex))));
}

// функція сортування таблиці 

//отримує всі рядки таблиці, визначає чи числова колонка і сортує відповідно,
// переставляє рядки в тілі таблиці
function sortTableByColumn(table, columnIndex) {
  const tbody = table.tBodies[0]; //отримуємо колекцію всіх рядків тіла таблиці
  const rows = Array.from(tbody.querySelectorAll("tr")); //перетворює NodeList з усіх рядків в масив
  const numeric = isColumnNumeric(rows, columnIndex); 

  rows.sort((a, b) => {
    const cellA = getCellValue(a, columnIndex);
    const cellB = getCellValue(b, columnIndex);

    return numeric
      ? parseFloat(cellA) - parseFloat(cellB) //якщо колонка числова, тоді сортуємо відніманням чисел з комірок
      : cellA.localeCompare(cellB); // якщо колонка текстова - сортуємо методом порівняння рядків з урахуванням алфавіту
  });

  rows.forEach(row => tbody.appendChild(row)); 
}

// функція додає обробники подій кліку на кожен заголовок таблиці
function addTableClickHandlers(table) {
  const headers = table.querySelectorAll("th");
  headers.forEach((header, index) => {
    header.addEventListener("click", () => sortTableByColumn(table, index));
  });
}

// --- Підключення обробників подій та сортування таблиці--- //
document.addEventListener("keydown", listenKeyPresses);
addTableClickHandlers(table);