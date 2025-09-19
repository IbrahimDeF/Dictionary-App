let input = document.querySelector("input");
let button = document.querySelector("button");
let result = document.querySelector(".result-card");

button.onclick = function () {
  result.innerHTML = "";
  let word = input.value;
  let apiLink = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
  if (input.value !== "") {
    fetch(apiLink)
      .then((response) => response.json())
      .then((data) => {
        showData(data);
        return data;
      })
      .catch((erorr) => {
        console.error("Erorr: ", erorr);
        result.style.display = "block";
        result.innerHTML =
          "<p style='color:red;'>❌ This word was not found Try agin</p>";
      });
  }
  input.value = "";
};

function showData(data) {
  data = data[0];
  // create Element
  let h2 = document.createElement("h2");
  let meaning = document.createElement("div");
  let example = document.createElement("div");
  let sourceUrls = document.createElement("a");
  let lisense = document.createElement("button");

  // add class
  meaning.className = "meaning";
  example.className = "example";
  lisense.className = "audio-btn";

  //   check the audio
  if (data.phonetics[0].audio) {
    let audio = new Audio(data.phonetics[0].audio);
    lisense.innerHTML = "🔊 Play Audio";
    lisense.onclick = function () {
      audio.play();
    };
  } else {
    lisense.innerHTML = "No audio available";
    lisense.disabled = true;
  }

  // add text
  result.style.display = "block";
  h2.innerHTML = `Word: ${data.word}`;

  //   check for meaning
  if (data.meanings[0].definitions[0].definition) {
    meaning.innerHTML = `meaning: ${data.meanings[0].definitions[0].definition}`;
  } else {
    meaning.innerHTML = "No meaning To show";
  }

  //   check for example
  if (data.meanings[0].definitions[0].example) {
    example.innerHTML = `Example: ${data.meanings[0].definitions[0].example}`;
  } else {
    example.innerHTML = "No Example To show";
  }

  if (data.sourceUrls[0]) {
    sourceUrls.innerHTML = "source";
    sourceUrls.href = data.sourceUrls[0];
    sourceUrls.target = "_blank";
  } else {
    sourceUrls.innerHTML = "No source to show";
  }

  //   append Element
  result.appendChild(h2);
  result.appendChild(meaning);
  result.appendChild(example);
  result.appendChild(sourceUrls);
  result.appendChild(lisense);
}
