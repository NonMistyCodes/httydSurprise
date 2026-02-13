let chosenDragon = '';


const firebaseConfig = {
    apiKey: "AIzaSyD6Iehy5p1qLvMr8WT0JAjlWBhDa2sHlK8",
    authDomain: "temp-77599.firebaseapp.com",
    projectId: "temp-77599",
    storageBucket: "temp-77599.firebasestorage.app",
    messagingSenderId: "1067022425784",
    appId: "1:1067022425784:web:86b45e81ff5ee98b1a9e4d"
};
    

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

function chooseDragon(dragon) {
chosenDragon = dragon;
document.getElementById('dragonScreen').classList.add('hidden');
document.getElementById('mapScreen').classList.remove('hidden');
}


function showInfo(text) {
const box = document.getElementById('infoBox');
box.innerText = text;
box.style.display = 'block';
}


function hideInfo() {
document.getElementById('infoBox').style.display = 'none';
}


function finalMessage(location) {

  const modal = document.getElementById("valentineModal");
  const title = document.getElementById("modalTitle");
  const text = document.getElementById("modalText");
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  yesBtn.style.display = "inline-block";
  noBtn.style.display = "inline-block";
  yesBtn.innerText = "Yes ❤️";
  noBtn.innerText = "No 😅";

  yesBtn.onclick = null;
  noBtn.onclick = null;

  title.innerText = `Destination: ${location} ⛰️`;
  text.innerText =
    `You and your ${chosenDragon} will soar to ${location}...\n\n` +
    `But even the greatest dragon riders need the right partner.\n\n` +
    `Would you like to fly together this February 14th?✨`;

  modal.classList.remove("hidden");

  yesBtn.onclick = function () {
    text.innerText =
      "Then our adventure begins. I can’t wait to fly into the sunset with you.🐉";
    noBtn.style.display = "none";
    yesBtn.innerText = "Close";
    yesBtn.onclick = function () {
      modal.classList.add("hidden");
    };
    databaseWrite("yes",location);
  };

  noBtn.onclick = function () {
    title.innerText = ``
    text.innerText =
      `Even the bravest dragon riders get nervous. That's fine! Have a cozy weekend with your ${chosenDragon}😊`;
    noBtn.style.display = "none";
    yesBtn.innerText = "Okay bye now 😅"; 
    databaseWrite("no", location);

    yesBtn.onclick = function () {
    modal.classList.add("hidden");
    };
  };

}

function databaseWrite(answer, selectedLocation) {
    const today = new Date();
    db.ref('/response/').push({
    "answer": answer,
    "location": selectedLocation,
    "timestamp": today.toLocaleString()
  });
}

