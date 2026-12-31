const themeButton = document.querySelector(".sun");
const body = document.querySelector("body");
const headerLogo = document.querySelector(".header-logo");
const themeIcon = themeButton.querySelector("img");
const switchButtons = document.querySelectorAll(".switch-button");
const filterButtons = document.querySelectorAll(".headButton");
const extensionCards = document.querySelectorAll(".extension-card");
const removeButtons = document.querySelectorAll(".remove-button");
themeButton.addEventListener("click", function () {
	body.classList.toggle("light-theme");

	if (body.classList.contains("light-theme")) {
		themeIcon.src = "./assets/images/icon-moon.svg";
		headerLogo.src = "./assets/images/logo.svg";
	} else {
		themeIcon.src = "./assets/images/icon-sun.svg";
		headerLogo.src = "./assets/images/logo-dark.svg";
	}
});
switchButtons.forEach(function (switchButton) {
	switchButton.addEventListener("click", function () {
		switchButton.classList.toggle("on");

		const card = switchButton.closest(".extension-card");

		const selectedFilter = document.querySelector(".headButton.selected");

		const filterName = selectedFilter.textContent;
	});
});
filterButtons.forEach(function (filterButton) {
	filterButton.addEventListener("click", function () {
		filterButtons.forEach(function (button) {
			button.classList.remove("selected");
		});

		filterButton.classList.add("selected");

		const filterName = filterButton.textContent;

		extensionCards.forEach(function (card) {
			const cardSwitch = card.querySelector(".switch-button");

			const isActive = cardSwitch.classList.contains("on");

			if (filterName === "All") {
				card.style.display = "flex";
			} else if (filterName === "Active" && isActive) {
				card.style.display = "flex";
			} else if (filterName === "Inactive" && !isActive) {
				card.style.display = "flex";
			} else {
				card.style.display = "none";
			}
		});
	});
});
removeButtons.forEach(function (removeButton) {
	removeButton.addEventListener("click", function () {
		removeButton.closest(".extension-card").remove();
	});
});
