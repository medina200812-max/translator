async function searchWord() {
    const word = document.getElementById("wordInput").value;
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "Loading...";
        const dictResponse = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
        const dictData = await dictResponse.json();
        const definition = dictData[0].meanings[0].definitions[0].definition;

        const translateResponse = await fetch(
            `https://api.mymemory.translated.net/get?q=${word}&langpair=en|ru`
        );
        const translateData = await translateResponse.json();
        const translation = translateData.responseData.translatedText;

        resultDiv.innerHTML = `
            <h2>${word}</h2>
            <p><strong>Definition:</strong> ${definition}</p>
            <p><strong>Translation (RU):</strong> ${translation}</p>
        `;
        
}
