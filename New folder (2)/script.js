let singleElement = document.querySelectorAll(".elem");
let fullWindowElement = document.querySelectorAll(".fullElem");
let fullBox = document.querySelectorAll(".fullElements");
let closeBtn = document.querySelectorAll(".fullElem .top button");

// console.log(closeBtn);
// console.log(fullWindowElement);

function openFullWindow() {
  singleElement.forEach((e) => {
    // console.log(e.id);

    e.addEventListener("click", () => {
    //   fullBox[e.id].style.display = "block";
    fullBox.style.display = "block";

    });
  });
}
openFullWindow()

closeBtn.forEach((e) => {
  e.addEventListener("click", () => {
    fullWindowElement[e.id].style.display = "none";
  });
});
