    var favtitle = document.getElementById('title');
    var favurl = document.getElementById('url');
    var linkStore = [];

function displayMessage() {
        Swal.fire(`Site Name or Url is not valid, Please follow the rules below :

        
        -Site name must contain at least 3 characters
        -Site URL must be a valid one `);
}

function isValidUrl(url_string) {
  try {
    new URL(url_string);
    return true;
  } catch (error) {
    return false;
  }
}

if(localStorage.getItem('market')){
    linkStore = JSON.parse(localStorage.getItem('market'));
    displayUrl();
}

function creaturl(){
    if (!favtitle.value || !favurl.value) {
        displayMessage("Site Name and Site URL fields cannot be empty!");
        return; 
    }

    var rawUrl = favurl.value.trim();
    
    var httpsRegex = /^https?:\/\//i;

    if (!httpsRegex.test(rawUrl)) {
        rawUrl = 'https://' + rawUrl;
    }
    
    var urlWithoutProtocol = rawUrl.replace(httpsRegex, ''); 
    if (urlWithoutProtocol.indexOf('.') === -1 || urlWithoutProtocol.length < 5) {
        displayMessage("The URL must contain a dot (e.g., example.com) and must be long enough to be a valid domain.");
        return;
    }

    if (!isValidUrl(rawUrl)) {
        displayMessage("The URL is invalid. Please ensure it is a complete, well-formed URL (e.g., https://example.com).");

        return;
    }

    var url = {
        urlname : favtitle.value.trim() ,
        urllink : rawUrl
    };
    
    linkStore.push(url);
    localStorage.setItem('market' , JSON.stringify(linkStore)); 

    clearInputs();
    displayUrl();
}

    function clearInputs(){
        favtitle.value = '';
        favurl.value = '';
    }

    function displayUrl(){
        var cartona = ``
        for(var i=0; i < linkStore.length; i++){
            cartona += `
            <tr>
                    <td class="">${i+1}</td>
                    <td class="">${linkStore[i].urlname}</td>
                    <td><a target="_blank" href="${linkStore[i].urllink}">
                    <button class="btn btn-visit rounded">
                            <i class="fa-solid fa-eye"></i>
                            Visit</button>
                </a></td>
                    <td><button onclick = "deleteURL(${i})" class="btn btn-delete bg-danger rounded">
                            <i class="fa-solid fa-trash"></i>Delete</button></td>
                </tr>`
        }
        boxes.innerHTML = cartona;
    }

function deleteURL( elementIndex){
    linkStore.splice(elementIndex , 1);
    localStorage.setItem('market' , JSON.stringify(linkStore));
    displayUrl()
}


