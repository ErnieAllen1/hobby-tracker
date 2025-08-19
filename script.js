//Bob wants a proof of concept hobby tracker where you can add hobbies to your app. It should be stored in a array of Objects, that shows the day of the week, rating of hobby (1-5) in terms of enjoyment. It should keep track of how many times you did the hobby over the course of a week.

const hobbies = [];
const submitBtn = document.querySelector(".hobbyButton");
const output = document.querySelector(".output");
const hobbyDropdown = document.getElementById("existing-hobbies");
const rating = document.querySelector("#rating");
const starDisplay = document.querySelector("#star-display");
const hobbyInput = document.querySelector(".new-hobby");
rating.disabled = true;

const updateHobbyDropdown = function () {
  hobbyDropdown.innerHTML = "<option value='' selected>View Hobbies</option>";
  hobbies.forEach((h) => {
    const option = document.createElement("option");
    option.text = h.name;
    option.value = h.name;
    hobbyDropdown.appendChild(option);
  });
};

const updateTable = function (hobbyName) {
  const selectedDay = document.getElementById("days").value;
  const hobbyRow = document.getElementById("hobby-row");
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const daysIndex = days.indexOf(selectedDay) + 1;

  while (hobbyRow.cells.length <= daysIndex) {
    hobbyRow.appendChild(document.createElement("td"));
  }
  hobbyRow.cells[daysIndex].textContent = hobbyName;
};

const updateStars = function () {
  const starAmount = Number(rating.value);
  starDisplay.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = i <= starAmount ? "★" : "☆";
    star.style.cursor = rating.disabled ? "not-allowed" : "pointer";
    star.style.opacity = rating.disabled ? "0.5" : "1";
    star.addEventListener("click", function () {
      if (hobbyInput.value === "") return;
      rating.value = i;
      updateStars();
    });
    starDisplay.appendChild(star);
  }
};

const addHobby = function () {
  const hobbyToAdd = hobbyInput.value.trim().toLowerCase();
  const ratingInput = Number(rating.value);
  if (hobbyToAdd === "") {
    output.textContent =
      "Please choose a hobby from the list or add a new one.";
    return;
  }

  const hobby = hobbies.find((h) => h.name === hobbyToAdd);
  if (hobby) {
    hobby.counter++;
    hobby.totalRating += ratingInput;
    hobby.rating = hobby.totalRating / hobby.counter;
    output.textContent = `You have done ${hobbyToAdd} ${
      hobby.counter
    } time(s) this week. Rating is ${hobby.rating.toFixed(2)}`;
  } else {
    hobbies.push({
      name: hobbyToAdd,
      rating: ratingInput,
      counter: 1,
      totalRating: ratingInput,
    });
    updateHobbyDropdown();
    output.textContent = `${hobbyToAdd} added to your list. You gave it a rating of ${ratingInput}`;
  }
  document.querySelector(".new-hobby").value = "";
  rating.value = 5;
  rating.disabled = true;
  updateStars();
  updateTable(hobbyToAdd);
};

updateStars();
submitBtn.addEventListener("click", addHobby);
rating.addEventListener("input", updateStars);

hobbyInput.addEventListener("input", function () {
  if (hobbyInput.value.trim() === "") {
    rating.disabled = true;
  } else {
    rating.disabled = false;
  }
  updateStars();
});
