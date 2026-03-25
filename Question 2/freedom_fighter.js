document.addEventListener("DOMContentLoaded", function () {
  // Selects only the images inside #pics class
  const Mandela = document.querySelectorAll("#pics .Mandela");
  const favsElement = document.getElementById("favourites");
  const actElement = document.getElementById("actions");

  const total = Mandela.length;
  let favouriteCount = 0;

  // Inserts the counter above the pics div
  const counterDisplay = document.createElement("p");
  counterDisplay.id = "counter";
  counterDisplay.textContent = `Remaining images: ${total}`;
  document.body.insertBefore(counterDisplay, document.getElementById("pics"));

  // Adds spacing to pics container and styling
  const picsContainer = document.getElementById("pics");
  picsContainer.style.display = "grid";
  picsContainer.style.gridTemplateColumns = "repeat(auto-fit, minmax(200px, 1fr))";
  picsContainer.style.gap = "10px";
  picsContainer.style.padding = "10px";

  // Add spacing/grid layout to favourites 
  favsElement.style.display = "grid";
  favsElement.style.gridTemplateColumns = "repeat(auto-fit, minmax(200px, 1fr))";
  favsElement.style.gap = "10px";
  favsElement.style.padding = "10px";

  // Apply the hover tooltip to each image
  Mandela.forEach((img) => {
    img.style.width = "200px";
    img.style.height = "200px";
    img.style.objectFit = "cover";
    img.style.margin = "0";  

    img.addEventListener("mouseover", function () {
      img.title = img.alt;
    });

    img.addEventListener("click", function () {
      if (!img.classList.contains("selected")) {
        favouriteCount++;
        img.classList.add("selected");
        img.style.border = "3px solid green";

        const imageNum = img.alt.replace("#", "");

        const clone = img.cloneNode(true);

        // Removes "selected" class from the clone 
        clone.classList.remove("selected");

        clone.addEventListener("click", function () {
          revertImage(img, clone);
        });

        favsElement.appendChild(clone);
        logAction(`Image ${imageNum} selected as favorite number ${favouriteCount}`);
        updateCounter();

        if (favouriteCount === total) {
          logAction("All images have been selected.");
        }
      }
    });
  });
//Reverts the image to either favorites or original
  function revertImage(originalImg, favImg) {
    favImg.remove();
    originalImg.classList.remove("selected");
    originalImg.style.border = "";
    originalImg.style.width = "200px";
    originalImg.style.height = "200px";
    originalImg.style.objectFit = "cover";
    favouriteCount--;
    logAction(`Reverted: ${originalImg.alt} back to main list`);
    updateCounter();
  }

  function logAction(message) {
    const li = document.createElement("li");
    li.textContent = message;
    actElement.appendChild(li);
  }
//Shows the total number of available pics
  function updateCounter() {
    document.getElementById("counter").textContent =
      `Remaining images: ${total - favouriteCount}`;
  }
});