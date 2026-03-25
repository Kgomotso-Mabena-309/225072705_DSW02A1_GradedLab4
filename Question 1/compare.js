    const compareBtn = document.getElementById('compare-btn');
    const clearBtn   = document.getElementById('clear-btn');
    const expectedTA = document.getElementById('expected');
    const actualTA   = document.getElementById('actual');
    const resultUL   = document.getElementById('result');
    compareBtn.addEventListener('click', function () {

      //Remove any previous results
      resultUL.innerHTML = '';
      resultUL.className = '';      

      //splits textarea values into line
     const expectedText = expectedTA.value.trim();
      const actualText   = actualTA.value.trim();

      //For error handling and validation
      if (expectedText === '' && actualText === '') {
        const msg = document.createElement('li');
        msg.textContent = '⚠ Please enter text in both text areas before comparing.';
        msg.style.color = '#a00';
        resultUL.appendChild(msg);
        return;   
      }
      const expectedLines = expectedText.split('\n');
      const actualLines   = actualText.split('\n');

      // create a new element to hold results.
      const ol = document.createElement('ol');
      ol.id = 'differences';

      const maxLen = Math.max(expectedLines.length, actualLines.length);
      let   hasDifferences = false;

      for (let i = 0; i < maxLen; i++) {

        const expLine = expectedLines[i] ?? '';   
        const actLine = actualLines[i]   ?? '';

        //If a line does not match the corresponding line at the same index,a new list appears
         
         
        if (expLine !== actLine) {
          hasDifferences = true;

          const li = document.createElement('li');

    
          li.textContent = `Line ${i + i}:\n  < ${expLine}\n  > ${actLine}`;
          ol.appendChild(li);
        }
      }

      //Check if the number of lines differs.

      if (expectedLines.length !== actualLines.length) {
        hasDifferences = true;
        const li = document.createElement('li');
        li.textContent =
          `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
        ol.appendChild(li);
      }

      // Apply CSS class and heading message.
      if (hasDifferences) {

        const heading = document.createElement('li');
        heading.textContent = 'Texts are different';
        heading.style.listStyle = 'none';  
        ol.insertBefore(heading, ol.firstChild);
        ol.classList.add('change');
      } else {
        const li = document.createElement('li');
        li.textContent = 'No differences found';
        ol.appendChild(li);
        ol.classList.add('nochange');
      }

      //  Adds the completed <ol> inside the existing <ul>
      resultUL.appendChild(ol);
    });

    clearBtn.addEventListener('click', function () {
      //Add a clear button to reset the text areas and remove any existing differences
      
      expectedTA.value  = '';  
      actualTA.value    = '';  
      resultUL.innerHTML = '';  
      resultUL.className = '';  
    });